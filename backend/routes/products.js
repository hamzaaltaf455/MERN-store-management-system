const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  getProductBySku,
  addProduct,
  updateProduct,
  deleteProduct,
  getCategory,
  generateId
} = require('../data');

/**
 * @route   GET /api/products
 * @desc    Get all products with optional filters
 * @query   status, categoryId, lowStock
 * @access  Public
 */
router.get('/', (req, res) => {
  try {
    let products = getProducts();

    // Filter by status
    if (req.query.status) {
      products = products.filter(p => p.status === req.query.status);
    }

    // Filter by category
    if (req.query.categoryId) {
      const categoryId = parseInt(req.query.categoryId);
      products = products.filter(p => p.categoryId === categoryId);
    }

    // Filter by low stock
    if (req.query.lowStock === 'true') {
      products = products.filter(p => 
        p.status === 'active' && p.stock <= (p.lowStockThreshold || 10)
      );
    }

    res.json(products);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   GET /api/products/:id
 * @desc    Get product by ID
 * @access  Public
 */
router.get('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const product = getProduct(id);

    if (!product) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Product with ID ${id} not found`
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   POST /api/products
 * @desc    Create new product
 * @access  Public
 */
router.post('/', (req, res) => {
  try {
    const {
      name,
      sku,
      categoryId,
      price,
      cost,
      stock,
      lowStockThreshold,
      status,
      description
    } = req.body;

    // Validation
    if (!name || !sku || !categoryId || price === undefined || cost === undefined || stock === undefined) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Required fields: name, sku, categoryId, price, cost, stock'
      });
    }

    // Validate category exists
    const category = getCategory(categoryId);
    if (!category) {
      return res.status(400).json({
        error: 'Validation Error',
        message: `Category with ID ${categoryId} does not exist`
      });
    }

    // Check for duplicate SKU
    const existingProduct = getProductBySku(sku);
    if (existingProduct) {
      return res.status(409).json({
        error: 'Conflict',
        message: 'A product with this SKU already exists'
      });
    }

    // Validate numeric values
    if (price < 0 || cost < 0 || stock < 0) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Price, cost, and stock must be non-negative'
      });
    }

    const newProduct = {
      id: parseInt(generateId()),
      name,
      sku,
      categoryId: parseInt(categoryId),
      price: parseFloat(price),
      cost: parseFloat(cost),
      stock: parseInt(stock),
      lowStockThreshold: lowStockThreshold !== undefined ? parseInt(lowStockThreshold) : 10,
      status: status || 'active',
      description: description || '',
      createdAt: new Date().toISOString()
    };

    addProduct(newProduct);

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   PUT /api/products/:id
 * @desc    Update product
 * @access  Public
 */
router.put('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updates = req.body;

    // Check if product exists
    const product = getProduct(id);
    if (!product) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Product with ID ${id} not found`
      });
    }

    // Validate category if provided
    if (updates.categoryId) {
      const category = getCategory(updates.categoryId);
      if (!category) {
        return res.status(400).json({
          error: 'Validation Error',
          message: `Category with ID ${updates.categoryId} does not exist`
        });
      }
    }

    // Check for duplicate SKU if SKU is being updated
    if (updates.sku && updates.sku !== product.sku) {
      const existingProduct = getProductBySku(updates.sku);
      if (existingProduct) {
        return res.status(409).json({
          error: 'Conflict',
          message: 'A product with this SKU already exists'
        });
      }
    }

    // Validate numeric values
    if (updates.price !== undefined && updates.price < 0) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Price must be non-negative'
      });
    }
    if (updates.cost !== undefined && updates.cost < 0) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Cost must be non-negative'
      });
    }
    if (updates.stock !== undefined && updates.stock < 0) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Stock must be non-negative'
      });
    }

    // Prepare updates
    const sanitizedUpdates = {};
    const allowedFields = [
      'name', 'sku', 'categoryId', 'price', 'cost', 'stock',
      'lowStockThreshold', 'status', 'description'
    ];

    allowedFields.forEach(field => {
      if (updates[field] !== undefined) {
        if (['categoryId', 'stock', 'lowStockThreshold'].includes(field)) {
          sanitizedUpdates[field] = parseInt(updates[field]);
        } else if (['price', 'cost'].includes(field)) {
          sanitizedUpdates[field] = parseFloat(updates[field]);
        } else {
          sanitizedUpdates[field] = updates[field];
        }
      }
    });

    const updatedProduct = updateProduct(id, sanitizedUpdates);

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   PATCH /api/products/:id/stock
 * @desc    Update product stock (add or subtract)
 * @access  Public
 */
router.patch('/:id/stock', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { quantity } = req.body;

    if (quantity === undefined) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Quantity is required'
      });
    }

    const product = getProduct(id);
    if (!product) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Product with ID ${id} not found`
      });
    }

    const newStock = Math.max(0, product.stock + parseInt(quantity));
    const updatedProduct = updateProduct(id, { stock: newStock });

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   DELETE /api/products/:id
 * @desc    Delete product
 * @access  Public
 */
router.delete('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);

    // Check if product exists
    const product = getProduct(id);
    if (!product) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Product with ID ${id} not found`
      });
    }

    deleteProduct(id);

    res.json({
      message: 'Product deleted successfully',
      deletedProduct: product
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

module.exports = router;
