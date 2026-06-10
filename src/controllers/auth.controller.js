const userModel=require('../models/user.model.js');
const jwt= require("jsonwebtoken");
const bcrypt=require("bcryptjs");
const mail=require("../services/email.services.js");
const tokenBlackListModel = require('../models/tokenblacklist.model.js');
require("dotenv").config();

async function registerUser(req,res){
    try{
         const {name,email,password} = req.body;
         if(!name || !email || !password){
            return res.status(400).json({
                message:"Name , email, password are required"
            })
         }

         const isexists= await userModel.findOne({
            email
         })

         if(isexists){
            return res.status(409).json({
                message:"User already exists"
            })
         }
         const user= await userModel.create({
            name:name,
            email:email,
            password:password
         });

         const token= jwt.sign({
            id:user._id,
         },process.env.jwt_secret, {expiresIn:"3d"});

         mail.sendRegistrationMail(user.email,user.name);

         res.cookie("token",token);
         res.status(201).json({
            message:"user created sucessfully"
         })


    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message:error.message
        });
    }
}


async function loginUser(req,res){
    try{
        const {email,password}= req.body;
        const user= await userModel.findOne({email}).select("+password");

        if(!user){
            return res.status(401).json({
                message:"User not found"
            })
        }

        const isSame= await user.comparePassword(password);
        
        if(!isSame){
            return res.status(401).json({
                message:"Inavlid Password"
            })
        }

        const token= jwt.sign({
            id:user._id,
         },process.env.jwt_secret, {expiresIn:"3d"});

         res.cookie("token",token);
         res.status(200).json({
            message:"Login sucessfull"
         })
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message:error.message
        });
    }

}

async function logoutUser(req,res){
    try{
        const token=req.cookies.token || req.headers.authorization?.split(" ")[ 1 ];
        if(!token){
            return res.status(200).json({
                message:"Logout Sucessfull"
            })
        }

        await tokenBlackListModel.create({token:token});
        res.clearCookie("token");
        res.status(200).json({
            message:"Logout Sucessfull"
        })

    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message:"Something went wrong"
        });

    }
}


module.exports={registerUser,loginUser,logoutUser};