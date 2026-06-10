const accountModel=require("../models/account.model");


async function createAccount(req,res){
    try{
        const user=req.user;

        const account= await accountModel.create({
            user
        });

        res.status(201).json({
            message:"Account created sucessfully",
            account:account
        })
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message:error.message
        })
    }
}

async function getAccount(req,res){
    try{
        const accounts= await accountModel.find({
            user:req.user._id
        }).populate("user");

        if(!accounts){
            return res.status(200).json({
                message:"No account of the user"
            })
        }

        res.status(200).json({
            message:"Accounts retrieved sucessfully",
            accounts:accounts
        })
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message:error.message
        })
    }
}

async function getAccountBalance(req,res){
    try{

        const {accountId}=req.params
        console.log("accountId:", accountId);
        console.log("req.user._id:", req.user._id);
        const account= await accountModel.findOne({
            _id: accountId,
            user: req.user._id
            
        }).populate("user");

        if(!account){
            return res.status(400).json({
            message:"Account not found"
            })
        }

        const balance = await account.getBalance()

        res.status(200).json({
            message:"Balance retirved sucessfully",
            balance:balance,
            account:account
        })
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message:error.message
        })
    }
}

module.exports={createAccount,getAccount, getAccountBalance};