const authMiddleware=require("../middlewares/auth.middleware");
const express=require("express");
const accountController=require("../controllers/account.controller");

const router=express.Router();

router.post("/create",authMiddleware.authMiddleware,accountController.createAccount);

router.get("/get-accounts",authMiddleware.authMiddleware,accountController.getAccount)

router.get("/account-balance/:accountId",authMiddleware.authMiddleware,accountController.getAccountBalance);

module.exports=router;