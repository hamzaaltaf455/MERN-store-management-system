const express = require('express');
const router = express.Router();
const {
  getOrders,
  getOrder,
  addOrder,
  updateOrder,
  deleteOrder,
  getCustomer,
  getProduct,
  generateId
} = require('../data');

/**
 * @route   GET /api/orders
 * @desc    Get all orders with optional filters
 * @query   status, customerId, startDate, endDate
 * @access  Public
 */
router.get('/', (req, res) => {
  try {
    let orders = getOrders();

    // Filter by status
    if (req.query.status) {
      orders = orders.filter(o => o.status === req.query.status);
    }

    // Filter by customer
    if (req.query.customerId) {
      const customerId = parseInt(req.query.customerId);
      orders = orders.filter(o => o.customerId === customerId);
    }

    // Filter by date range
    if (req.query.startDate) {
      const startDate = new Date(req.query.startDate);
      orders = orders.filter(o => new Date(o.createdAt) >= startDate);
    }

    if (req.query.endDate) {
      const endDate = new Date(req.query.endDate);
      orders = orders.filter(o => new Date(o.createdAt) <= endDate);
    }

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   GET /api/orders/today
 * @desc    Get today's orders
 * @access  Public
 */
router.get('/today', (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const orders = getOrders().filter(order => {
      const orderDate = new Date(order.createdAt);
      orderDate.setHours(0, 0, 0, 0);
      return orderDate.getTime() === today.getTime();
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   GET /api/orders/:id
 * @desc    Get order by ID
 * @access  Public
 */
router.get('/:id', (req, res) => {
  try {
    const id = req.params.id;
    const order = getOrder(id);

    if (!order) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Order with ID ${id} not found`
      });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   POST /api/orders
 * @desc    Create new order
 * @access  Public
 */
router.post('/', (req, res) => {
  try {
    const { customerId, items, subtotal, tax, total } = req.body;

    // Validation
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Order must contain at least one item'
      });
    }

    if (subtotal === undefined || tax === undefined || total === undefined) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Subtotal, tax, and total are required'
      });
    }

    // Validate customer if provided
    if (customerId) {
      const customer = getCustomer(parseInt(customerId));
      if (!customer) {
        return res.status(400).json({
          error: 'Validation Error',
          message: `Customer with ID ${customerId} does not exist`
        });
      }
    }

    // Validate items
    for (const item of items) {
      if (!item.productId || !item.quantity || !item.price) {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Each item must have productId, quantity, and price'
        });
      }

      const product = getProduct(parseInt(item.productId));
      if (!product) {
        return res.status(400).json({
          error: 'Validation Error',
          message: `Product with ID ${item.productId} does not exist`
        });
      }

      // Check stock availability
      if (product.stock < item.quantity) {
        return res.status(400).json({
          error: 'Validation Error',
          message: `Insufficient stock for product: ${product.name}`
        });
      }
    }

    const newOrder = {
      id: generateId(),
      customerId: customerId ? parseInt(customerId) : null,
      items: items.map(item => ({
        productId: parseInt(item.productId),
        name: item.name,
        price: parseFloat(item.price),
        quantity: parseInt(item.quantity)
      })),
      subtotal: parseFloat(subtotal),
      tax: parseFloat(tax),
      total: parseFloat(total),
      status: 'completed',
      createdAt: new Date().toISOString()
    };

    addOrder(newOrder);

    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   PUT /api/orders/:id
 * @desc    Update order
 * @access  Public
 */
router.put('/:id', (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;

    // Check if order exists
    const order = getOrder(id);
    if (!order) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Order with ID ${id} not found`
      });
    }

    // Validate status if provided
    if (updates.status) {
      const validStatuses = ['pending', 'completed', 'cancelled'];
      if (!validStatuses.includes(updates.status)) {
        return res.status(400).json({
          error: 'Validation Error',
          message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
        });
      }
    }

    const sanitizedUpdates = {};
    if (updates.status !== undefined) sanitizedUpdates.status = updates.status;
    if (updates.customerId !== undefined) {
      sanitizedUpdates.customerId = updates.customerId ? parseInt(updates.customerId) : null;
    }

    const updatedOrder = updateOrder(id, sanitizedUpdates);

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   PATCH /api/orders/:id/cancel
 * @desc    Cancel order
 * @access  Public
 */
router.patch('/:id/cancel', (req, res) => {
  try {
    const id = req.params.id;

    const order = getOrder(id);
    if (!order) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Order with ID ${id} not found`
      });
    }

    if (order.status === 'cancelled') {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Order is already cancelled'
      });
    }

    const updatedOrder = updateOrder(id, { status: 'cancelled' });

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   DELETE /api/orders/:id
 * @desc    Delete order
 * @access  Public
 */
router.delete('/:id', (req, res) => {
  try {
    const id = req.params.id;

    // Check if order exists
    const order = getOrder(id);
    if (!order) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Order with ID ${id} not found`
      });
    }

    deleteOrder(id);

    res.json({
      message: 'Order deleted successfully',
      deletedOrder: order
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

module.exports = router;
