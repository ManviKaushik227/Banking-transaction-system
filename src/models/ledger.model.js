const mongoose= require("mongoose");


const ledgerSchema= new mongoose.Schema({
    account:{
        type: mongoose.Schema.Types.ObjectId,
        required:[true,"Account must be required to create a ledger"],
        ref:"accounts",
        immutable:true,
        index:true
    },
    amount:{
        type:Number,
        required:[true," Amount must be there"],
        immutable:true
    },
    type:{
        type:String,
        enum:["debit","credit"],
        required:true,
        immutable:true
    },
    transaction:{
        type: mongoose.Schema.Types.ObjectId,
        required:[true,"transaction is  required to create a ledger"],
        ref:"transactions",
        immutable:true,
        index:true
    }



},{
    timestamps:true
})



const preventLedgerModification= function(){
    throw new error("Cannot modify a ledger");
}

ledgerSchema.pre('findOneAndUpdate', preventLedgerModification);
ledgerSchema.pre('updateOne', preventLedgerModification);
ledgerSchema.pre('deleteOne', preventLedgerModification);
ledgerSchema.pre('remove', preventLedgerModification);
ledgerSchema.pre('deleteMany', preventLedgerModification);
ledgerSchema.pre('updateMany', preventLedgerModification);
ledgerSchema.pre("findOneAndDelete", preventLedgerModification);
ledgerSchema.pre("findOneAndReplace", preventLedgerModification);

const ledgerModel = mongoose.model('ledger', ledgerSchema);

module.exports = ledgerModel;