const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const Category = require('../models/Category');

// GET all expenses
router.get('/', async (req, res) => {
  try {
    const expenses = await Expense.find()
      .populate('categoryId', 'name')
      .sort({ createdAt: -1 });
    
    return res.status(200).json({ ok: true, data: expenses });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

// POST create new expense
router.post('/', async (req, res) => {
  try {
    const { categoryId, amount, description } = req.body;
    
    // Validation
    if (!categoryId || !amount || !description) {
      return res.status(400).json({ 
        ok: false, 
        error: 'Category, amount, and description are required' 
      });
    }
    
    if (amount <= 0) {
      return res.status(400).json({ 
        ok: false, 
        error: 'Amount must be greater than 0' 
      });
    }
    
    // Check if category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({ ok: false, error: 'Category not found' });
    }
    
    // Create expense
    const expense = new Expense({ categoryId, amount, description });
    await expense.save();
    
    // Populate category info before returning
    await expense.populate('categoryId', 'name');
    
    // Check total expenses for budget alert
    const allExpenses = await Expense.find();
    const totalExpenses = allExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const budgetLimit = process.env.BUDGET_LIMIT || 1000;
    
    // We'll add email service later
    if (totalExpenses > budgetLimit) {
      console.log(`Budget exceeded! Total: $${totalExpenses}, Limit: $${budgetLimit}`);
      const emailService = require('../services/emailService');
      await emailService.sendBudgetAlert(totalExpenses, budgetLimit);
    }
    
    return res.status(201).json({ ok: true, data: expense });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

// DELETE expense
router.delete('/:id', async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);
    
    if (!expense) {
      return res.status(404).json({ ok: false, error: 'Expense not found' });
    }
    
    return res.status(200).json({ ok: true, data: expense });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

module.exports = router;