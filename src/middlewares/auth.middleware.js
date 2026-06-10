const jwt=require("jsonwebtoken");
const userModel=require('../models/user.model.js');
const tokenBlackListModel = require("../models/tokenblacklist.model.js");
require("dotenv").config();


async function authMiddleware(req,res,next){
    try{
        const token=req.cookies.token || req.headers.authorization?.split(" ")[ 1 ];
        if(!token){
            return res.status(401).json({
                message:"unauthorized token is missing"
            })
        }

        const isBlacklist= await tokenBlackListModel.findOne({token});
        if(isBlacklist){
            return res.status(401).json({
                message:"Unauthorized access, token is invalid"
            })
        }

        const decoded= jwt.verify(token,process.env.jwt_secret);
        console.log(decoded);

        const user=  await userModel.findById(decoded.id);

        req.user=user;

        next();
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message:error.message
        })
    }
}

async function authinitialMiddleware(req,res,next){
    try{
        const token=req.cookies.token || req.headers.authorization?.split(" ")[ 1 ];
        if(!token){
            return res.status(401).json({
                message:"unauthorized token is missing"
            })
        }

        const isBlacklist= await tokenBlackListModel.findOne({token});
        if(isBlacklist){
            return res.status(401).json({
                message:"Unauthorized access, token is invalid "
            })
        }

        const decoded= jwt.verify(token,process.env.jwt_secret);
        console.log(decoded);

        const user=  await userModel.findById(decoded.id).select("+systemUser");
        if(!user.systemUser){
            return res.status(409).json({
                message:"You are not authorized to perform this transaction"
            })
        }

        req.user=user;

        next();
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message:error.message
        })
    }
}

module.exports={authMiddleware, authinitialMiddleware};