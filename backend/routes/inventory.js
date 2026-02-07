const express = require('express');
const router = express.Router();
const {
  getInventoryTransactions,
  addInventoryTransaction,
  getProduct,
  generateId
} = require('../data');

/**
 * @route   GET /api/inventory/transactions
 * @desc    Get all inventory transactions
 * @query   productId, type
 * @access  Public
 */
router.get('/transactions', (req, res) => {
  try {
    let transactions = getInventoryTransactions();

    // Filter by product
    if (req.query.productId) {
      const productId = parseInt(req.query.productId);
      transactions = transactions.filter(t => t.productId === productId);
    }

    // Filter by type
    if (req.query.type) {
      transactions = transactions.filter(t => t.type === req.query.type);
    }

    res.json(transactions);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   POST /api/inventory/transactions
 * @desc    Add inventory transaction
 * @access  Public
 */
router.post('/transactions', (req, res) => {
  try {
    const { productId, type, quantity, notes, orderId } = req.body;

    // Validation
    if (!productId || !type || quantity === undefined) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'productId, type, and quantity are required'
      });
    }

    // Validate product exists
    const product = getProduct(parseInt(productId));
    if (!product) {
      return res.status(400).json({
        error: 'Validation Error',
        message: `Product with ID ${productId} does not exist`
      });
    }

    // Validate transaction type
    const validTypes = ['stock_in', 'stock_out', 'sale', 'adjustment'];
    if (!validTypes.includes(type)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: `Invalid type. Must be one of: ${validTypes.join(', ')}`
      });
    }

    const newTransaction = {
      id: generateId(),
      productId: parseInt(productId),
      type,
      quantity: parseInt(quantity),
      notes: notes || '',
      orderId: orderId || null,
      createdAt: new Date().toISOString()
    };

    addInventoryTransaction(newTransaction);

    res.status(201).json(newTransaction);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   POST /api/inventory/stock-in
 * @desc    Record stock in transaction
 * @access  Public
 */
router.post('/stock-in', (req, res) => {
  try {
    const { productId, quantity, notes } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'productId and quantity are required'
      });
    }

    const product = getProduct(parseInt(productId));
    if (!product) {
      return res.status(400).json({
        error: 'Validation Error',
        message: `Product with ID ${productId} does not exist`
      });
    }

    if (quantity <= 0) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Quantity must be positive for stock in'
      });
    }

    const transaction = {
      id: generateId(),
      productId: parseInt(productId),
      type: 'stock_in',
      quantity: parseInt(quantity),
      notes: notes || '',
      createdAt: new Date().toISOString()
    };

    addInventoryTransaction(transaction);

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   POST /api/inventory/stock-out
 * @desc    Record stock out transaction
 * @access  Public
 */
router.post('/stock-out', (req, res) => {
  try {
    const { productId, quantity, notes } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'productId and quantity are required'
      });
    }

    const product = getProduct(parseInt(productId));
    if (!product) {
      return res.status(400).json({
        error: 'Validation Error',
        message: `Product with ID ${productId} does not exist`
      });
    }

    if (quantity <= 0) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Quantity must be positive for stock out'
      });
    }

    const transaction = {
      id: generateId(),
      productId: parseInt(productId),
      type: 'stock_out',
      quantity: -parseInt(quantity),
      notes: notes || '',
      createdAt: new Date().toISOString()
    };

    addInventoryTransaction(transaction);

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   POST /api/inventory/sale
 * @desc    Record sale transaction
 * @access  Public
 */
router.post('/sale', (req, res) => {
  try {
    const { productId, quantity, orderId } = req.body;

    if (!productId || !quantity || !orderId) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'productId, quantity, and orderId are required'
      });
    }

    const product = getProduct(parseInt(productId));
    if (!product) {
      return res.status(400).json({
        error: 'Validation Error',
        message: `Product with ID ${productId} does not exist`
      });
    }

    const transaction = {
      id: generateId(),
      productId: parseInt(productId),
      type: 'sale',
      quantity: -parseInt(quantity),
      notes: `Order #${orderId}`,
      orderId,
      createdAt: new Date().toISOString()
    };

    addInventoryTransaction(transaction);

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

module.exports = router;
