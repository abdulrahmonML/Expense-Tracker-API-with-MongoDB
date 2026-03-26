const express = require("express");
const router = express.Router();
/* const Transaction = require("../models/transaction"); */
const {
  getTransactions,
  createTransaction,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
} = require("../controllers/transactionController");

// CREATE TRANSACTIONS
router.post("/", createTransaction);

// GET ALL TRANSACTIONS
router.get("/", getTransactions);

//GET TRANSACTIONS BY ID
router.get("/:id", getTransactionById);

//UPDATE TRANSACTION
router.put("/:id", updateTransaction);

// DELETE TRANSACTION

router.delete("/:id", deleteTransaction);

module.exports = router;
