const Transaction = require("../models/transaction");

const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      data: transactions,
      message: "Transactions fetched successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const createTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.create(req.body);

    res.status(201).json({
      data: transaction,
      message: "Transaction created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getTransactionById = async (req, res) => {
  // destructuring is what happened here for id.. simple analogy means take the property id from req.params, make it a variable of it own.
  const { id } = req.params;

  try {
    const transaction = await Transaction.findById(id);

    if (!transaction) {
      return res.status(404).json({
        message: "Transaction not found",
      });
    }

    res.status(200).json({
      data: transaction,
      message: "transaction fetched successfully",
    });
  } catch (error) {
    // invalid MongoDB objectId
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid transaction ID",
      });
    }
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateTransaction = async (req, res) => {
  const { id } = req.params;

  try {
    const transaction = await Transaction.findByIdAndUpdate(
      id,
      { $set: req.body },
      { returnDocument: "after", runValidators: true },
    );

    if (!transaction) {
      return res.status(404).json({
        message: "Transaction not found",
      });
    }

    res.status(200).json({
      data: transaction,
      message: "Transaction updated successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid transaction ID.",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    const transaction = await Transaction.findByIdAndDelete(id);

    if (!transaction) {
      return res.status(404).json({
        message: "Transaction not found",
      });
    }

    res.status(200).json({
      data: transaction,
      message: `transaction deleted successfully`,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid id",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getTransactions,
  createTransaction,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
};
