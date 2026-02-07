const express = require('express');
const router = express.Router();
const {
  getCategories,
  getCategory,
  addCategory,
  updateCategory,
  deleteCategory,
  generateId
} = require('../data');

/**
 * @route   GET /api/categories
 * @desc    Get all categories
 * @access  Public
 */
router.get('/', (req, res) => {
  try {
    const categories = getCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   GET /api/categories/:id
 * @desc    Get category by ID
 * @access  Public
 */
router.get('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const category = getCategory(id);

    if (!category) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Category with ID ${id} not found`
      });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   POST /api/categories
 * @desc    Create new category
 * @access  Public
 */
router.post('/', (req, res) => {
  try {
    const { name, description } = req.body;

    // Validation
    if (!name) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Category name is required'
      });
    }

    // Check for duplicate name
    const categories = getCategories();
    const existingCategory = categories.find(
      c => c.name.toLowerCase() === name.toLowerCase()
    );

    if (existingCategory) {
      return res.status(409).json({
        error: 'Conflict',
        message: 'A category with this name already exists'
      });
    }

    const newCategory = {
      id: parseInt(generateId()),
      name,
      description: description || '',
      createdAt: new Date().toISOString()
    };

    addCategory(newCategory);

    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   PUT /api/categories/:id
 * @desc    Update category
 * @access  Public
 */
router.put('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, description } = req.body;

    // Check if category exists
    const category = getCategory(id);
    if (!category) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Category with ID ${id} not found`
      });
    }

    // Validation
    if (name !== undefined && !name) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Category name cannot be empty'
      });
    }

    // Check for duplicate name (excluding current category)
    if (name) {
      const categories = getCategories();
      const duplicateName = categories.find(
        c => c.id !== id && c.name.toLowerCase() === name.toLowerCase()
      );

      if (duplicateName) {
        return res.status(409).json({
          error: 'Conflict',
          message: 'A category with this name already exists'
        });
      }
    }

    const updates = {};
    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;

    const updatedCategory = updateCategory(id, updates);

    res.json(updatedCategory);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   DELETE /api/categories/:id
 * @desc    Delete category
 * @access  Public
 */
router.delete('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);

    // Check if category exists
    const category = getCategory(id);
    if (!category) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Category with ID ${id} not found`
      });
    }

    // Note: In a real application, you might want to check if products
    // are using this category before deletion
    const { getProducts } = require('../data');
    const productsInCategory = getProducts().filter(p => p.categoryId === id);

    if (productsInCategory.length > 0) {
      return res.status(400).json({
        error: 'Bad Request',
        message: `Cannot delete category. ${productsInCategory.length} product(s) are using this category`
      });
    }

    deleteCategory(id);

    res.json({
      message: 'Category deleted successfully',
      deletedCategory: category
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

module.exports = router;
