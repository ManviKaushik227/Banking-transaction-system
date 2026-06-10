const express=require("express");
const transactionController=require("../controllers/transaction.controller.js");
const authMiddleware=require("../middlewares/auth.middleware");

const router=express.Router();


router.post("/transfer",authMiddleware.authMiddleware,transactionController.createTransaction);
router.post("/initiate-funds",authMiddleware.authinitialMiddleware, transactionController.createintialTransaction);
router.get("/history",authMiddleware.authMiddleware,transactionController.getHistory);
router.get("/history/:accountId",authMiddleware.authMiddleware,transactionController.getAccountTransactions);

module.exports=router;