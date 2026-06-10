const mongoose = require('mongoose'); 
const ledgerModel=require("../models/ledger.model");


const accountSchema= new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        required:[true, "Account must be associated with a user"],
        ref:"users",
        index:true
    },
    status:{
        type:String,
        enum:{
            values:["active","frozen","inactive"],
            message:"Status can be either active frozen or inactive"
         },
        default:"active"
    },
    currency:{
        type: String,
        required:[true, "Currency is required to create an account"],
        default:"INR"
    }
},{
    timestamps:true
})


accountSchema.index({ user: 1, status: 1 })

accountSchema.methods.getBalance = async function (session = null) {

    const balanceData = await ledgerModel.aggregate([
        { $match: { account: this._id } },
        {
            $group: {
                _id: null,
                totalDebit: {
                    $sum: {
                        $cond: [
                            { $eq: ["$type", "debit"] },
                            "$amount",
                            0
                        ]
                    }
                },
                totalCredit: {
                    $sum: {
                        $cond: [
                            { $eq: ["$type", "credit"] },
                            "$amount",
                            0
                        ]
                    }
                }
            }
        },
        {
            $project: {
                _id: 0,
                balance: { $subtract: ["$totalCredit", "$totalDebit"] }
            }
        }
    ]).session(session); // 🔥 IMPORTANT ADDITION

    return balanceData.length ? balanceData[0].balance : 0;
};

const accountModel= mongoose.model("accounts",accountSchema);


module.exports=accountModel;