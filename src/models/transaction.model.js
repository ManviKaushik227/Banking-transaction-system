const mongoose= require("mongoose");


const transactionSchema= new mongoose.Schema({
    from:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"accounts",
        required: [ true, "Transaction must be associated with a from account" ],
        index:true
    },
    to:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"accounts",
        required: [ true, "Transaction must be associated with a to account" ],
        index:true
    },
    status:{
        type:String,
        enum:{
            values:["pending","completed","reversed","failed"],
            message: "Status can be either PENDING, COMPLETED, FAILED or REVERSED"
        },
        default:"pending"
    },
    amount:{
        type:Number,
        required: [ true, "Transaction should have a amount" ],
        min:[0, "Transactions cannot be negative"]
    },
    idempotentKey:{
        type:String,
        required:true,
        unique:true,
        index:true
    }
}, {timestamps:true})

const transactionModel= mongoose.model("transactions",transactionSchema);

module.exports=transactionModel;