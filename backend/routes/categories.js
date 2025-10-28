const express = require('express');
const router = express.Router();
const Category = require('../models/Category');

// GET all categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    return res.status(200).json({ ok: true, data: categories });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

// POST create new category
router.post('/', async (req, res) => {
  try {
    const { name } = req.body;
    
    if (!name) {
      return res.status(400).json({ ok: false, error: 'Name is required' });
    }

    const category = new Category({ name });
    await category.save();
    
    return res.status(201).json({ ok: true, data: category });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

// DELETE category
router.delete('/:id', async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    
    if (!category) {
      return res.status(404).json({ ok: false, error: 'Category not found' });
    }
    
    return res.status(200).json({ ok: true, data: category });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

module.exports = router;