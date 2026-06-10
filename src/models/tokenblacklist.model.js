const mongoose= require("mongoose");


const tokenblSchema= new mongoose.Schema({
    token:{
        type:String,
        require:["true","Token is required to blacklist"],
        unique:true
    }
},{timestamps:true});

tokenblSchema.index({ createdAt: 1 }, {
    expireAfterSeconds: 60 * 60 * 24 * 3 // 3 days
})


const tokenBlackListModel= mongoose.model("tokenBlacklist",tokenblSchema);

module.exports= tokenBlackListModel;
