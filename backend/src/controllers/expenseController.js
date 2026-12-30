const Expense = require("../models/expenseModel");

// Get All Transactions
const getAllExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });

    res.status(200).json(
      expenses.map((item) => ({
        ...item.toObject(),
        id: item._id.toString(),
      })),
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add Transaction
const createExpense = async (req, res) => {
  try {
    const expense = await Expense.create(req.body);

    res.status(201).json({
      message: "Transaction Added Successfully",
      expense: {
        ...expense.toObject(),
        id: expense._id.toString(),
      },
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get Single Transaction
const getExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Transaction Not Found" });
    }

    res.status(200).json(expense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update Transaction
const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!expense) {
      return res.status(404).json({ message: "Transaction Not Found" });
    }

    res.status(200).json({
      message: "Transaction Updated Successfully",
      expense,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete Transaction
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Transaction Not Found" });
    }

    res.status(200).json({
      message: "Transaction Deleted Successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getAllExpenses,
  createExpense,
  getExpense,
  updateExpense,
  deleteExpense,
};
