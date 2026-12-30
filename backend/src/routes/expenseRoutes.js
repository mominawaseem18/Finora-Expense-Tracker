const express = require("express");
const router = express.Router();

const {
  getAllExpenses,
  getExpense,
  createExpense,
  updateExpense,
  deleteExpense,
} = require("../controllers/expenseController");

// Get all expenses
router.get("/", getAllExpenses);

// Get single expense
router.get("/:id", getExpense);

// Create expense
router.post("/", createExpense);

// Update expense
router.put("/:id", updateExpense);

// Delete expense
router.delete("/:id", deleteExpense);

module.exports = router;
