const { default: mongoose } = require("mongoose");
const accountModel = require("../models/account.model");
const transactionModel = require("../models/transaction.model");
const userModel = require("../models/user.model");
const ledgerModel = require("../models/ledger.model");
const  {sendTransactionEmail ,sendTransactionFailureEmail}= require("../services/email.services");




async function createTransaction(req,res){
    try{
        const { toAcc, fromAcc, amount,idmKey}= req.body;
        if(!toAcc || !fromAcc || !amount ||  !idmKey){
            return res.status(400).json({
                message:"FromAccount, toAccount, amount and idempotencyKey are required"
            })
        }

        const toUserAcc= await accountModel.findById(toAcc);
        const fromUserAcc = await accountModel.findOne({
            _id: fromAcc,
            user: req.user._id
        });

        if (!fromUserAcc) {
            return res.status(403).json({
                    message: "You are not authorized to use this account"
            });
        }

        if(!toUserAcc){
            return res.status(400).json({
                message:"User not found"
            })
        }

        const isAlreadytransaction= await transactionModel.findOne({
            idempotentKey:idmKey
        })

        if(isAlreadytransaction){
            if(isAlreadytransaction.status==="pending"){
                return res.status(200).json({
                    message:"Transaction still pending"
                })
            }
            if(isAlreadytransaction.status==="completed"){
                return res.status(200).json({
                    message:"Transaction already completed"
                })
            }
            if(isAlreadytransaction.status==="reversed"){
                return res.status(500).json({
                    message:"Transaction reversed"
                })
            }
            if(isAlreadytransaction.status==="failed"){
                return res.status(500).json({
                    message:"Transaction failed!Please try again"
                })
            }
        }

        if(fromUserAcc.status!=="active" || toUserAcc.status!=="active"){
            return res.status(400).json({
                    message:"Account is not active"
                })
        }


        let transaction
        try{
            const session= await  mongoose.startSession();
            session.startTransaction()

            await accountModel.updateOne(
                { _id: fromUserAcc._id },
                { $inc: { __v: 1 } } 
            ).session(session);

            const balance = await fromUserAcc.getBalance(); 

            if (balance < amount) {
                await session.abortTransaction();
                session.endSession();
                return res.status(400).json({
                    message: "Account balance not sufficient"
                });
            }

            transaction = (await transactionModel.create([{
                from: fromUserAcc._id,
                to: toUserAcc._id,
                amount,
                status: "pending",
                idempotentKey: idmKey
                }], { session }))[0];

            const debitLedger= await ledgerModel.create([{
                account:fromUserAcc._id,
                amount:amount,
                transaction:transaction._id,
                type:"debit"
            }],{session })[0]

            // await (() => {
            // return new Promise((resolve) => setTimeout(resolve, 20 * 1000));
            // })()

            const creditLedger= await ledgerModel.create([{
                account:toUserAcc._id,
                amount:amount,
                transaction:transaction._id,
                type:"credit"
            }],{session })[0]

             
            transaction = await transactionModel.findOneAndUpdate(
                { _id: transaction._id },
                { status: "completed" },
                {
                    session,
                    new: true
                }
            );

            await session.commitTransaction();
            session.endSession()
        }
        catch(error){
            console.error(error);
            if (error.code === 112 || error.errorLabels?.includes('TransientTransactionError')) {
                return res.status(200).json({ 
                    message: "Transaction still pending (Concurrent request handled)" 
                });
            }
            return res.status(400).json({
                message:"Transaction is Pending due to some issue, please retry after sometime"
            })
        }

        await sendTransactionEmail(req.user.email,req.user.name,amount,toAcc);
        res.status(201).json({
            message:"Transaction created sucessfully",
            transaction: transaction
        })

    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message:"Something went wrong"
        })
    }
    
}




async function createintialTransaction(req,res){
    try{
        const { toAcc, amount,idmKey}= req.body;

        if(!toAcc  || !amount ||  !idmKey){
            return res.status(400).json({
                message:" toAccount, amount and idempotencyKey are required"
            })
        }

        const toUserAcc= await accountModel.findOne({
            _id:toAcc
        });

        console.log(toUserAcc);

        if(!toUserAcc){
            return res.status(400).json({
                message:"User not found"
            })
        }

        const isAlreadytransaction= await transactionModel.findOne({
            idempotentKey:idmKey
        })

        if(isAlreadytransaction){
            if(isAlreadytransaction.status==="pending"){
                return res.status(200).json({
                    message:"Transaction still pending"
                })
            }
            if(isAlreadytransaction.status==="completed"){
                return res.status(200).json({
                    message:"Transaction completed"
                })
            }
            if(isAlreadytransaction.status==="reversed"){
                return res.status(500).json({
                    message:"Transaction reversed"
                })
            }
            if(isAlreadytransaction.status==="pending"){
                return res.status(500).json({
                    message:"Transaction failed!Please try again"
                })
            }
        }

        if(toUserAcc.status!=="active"){
            return res.status(400).json({
                    message:"Account is not active"
                })
        }

        const fromUserAcc= await accountModel.findOne({
            user:req.user._id
        });

        console.log(fromUserAcc);

        let transaction
        try{
            const session= await  mongoose.startSession();
            session.startTransaction()
 
            transaction = (await transactionModel.create([{
                from: fromUserAcc._id,
                to: toUserAcc._id,
                amount,
                status: "pending",
                idempotentKey: idmKey
                }], { session }))[0];

            const debitLedger= await ledgerModel.create([{
                account:fromUserAcc._id,
                amount:amount,
                transaction:transaction._id,
                type:"debit"
            }],{session })[0]

            const creditLedger= await ledgerModel.create([{
                account:toUserAcc._id,
                amount:amount,
                transaction:transaction._id,
                type:"credit"
            }],{session })[0]

            
            transaction = await transactionModel.findOneAndUpdate(
                { _id: transaction._id },
                { status: "completed" },
                {
                    session,
                    new: true
                }
            );

            console.log(transaction);

            await session.commitTransaction();
            session.endSession()
        }
        catch(error){
            console.error(error);
            return res.status(400).json({
                message:"Transaction is Pending due to some issue, please retry after sometime"
            })
        }

  
        res.status(201).json({
            message:"Initial funds transaction completed successfully",
            transaction: transaction
        })

    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message:"Something went wrong"
        })
    }
    
}


async function getHistory(req,res){
    try{
        const user=req.user;
        const accounts= await accountModel.find({ user:user._id});
        const accountIds = accounts.map(acc => acc._id);
        const transactions = await transactionModel.find({
            $or: [
                { from: { $in: accountIds } },
                { to: { $in: accountIds } }
            ]
        })
        

        res.status(200).json({
            message:"All history retrieved sucessfully",
            transactions:transactions
        })

    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message:"Something went wrong"
        })
    }
}

async function getAccountTransactions(req,res){
    try{
        const user=req.user;
        const {accountId} = req.params;

        const account =await accountModel.findOne({
            _id:accountId,
            user:user._id
        })

        if(!account){
            return res.status(400).json({
                message:"Not permitted"
            })
        }
    
        const transactions = await transactionModel.find({
            $or: [
                { from: account._id },
                { to: account._id }
            ]
        });

        res.status(200).json({
            message:"Account transaction history retrieved sucessfully",
            transactions:transactions
        })


    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message:"Something went wrong"
        })
    }
}






module.exports={createTransaction , createintialTransaction, getHistory ,getAccountTransactions};