const mongoose=require("mongoose");
require('dotenv').config()

async function connectDB(){
    try{
        await mongoose.connect(process.env.db_url);
        console.log("Connected to db");
    }
    catch(error){
        console.log(error);
    }
}

module.exports=connectDB;