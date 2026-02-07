const express = require('express');
const router = express.Router();
const {
  getCustomers,
  getCustomer,
  getCustomerByEmail,
  addCustomer,
  updateCustomer,
  deleteCustomer,
  generateId
} = require('../data');

/**
 * @route   GET /api/customers
 * @desc    Get all customers
 * @access  Public
 */
router.get('/', (req, res) => {
  try {
    const customers = getCustomers();
    res.json(customers);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   GET /api/customers/:id
 * @desc    Get customer by ID
 * @access  Public
 */
router.get('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const customer = getCustomer(id);

    if (!customer) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Customer with ID ${id} not found`
      });
    }

    res.json(customer);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   POST /api/customers
 * @desc    Create new customer
 * @access  Public
 */
router.post('/', (req, res) => {
  try {
    const { name, email, phone, address } = req.body;

    // Validation
    if (!name || !email) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Name and email are required'
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Invalid email format'
      });
    }

    // Check for duplicate email
    const existingCustomer = getCustomerByEmail(email);
    if (existingCustomer) {
      return res.status(409).json({
        error: 'Conflict',
        message: 'A customer with this email already exists'
      });
    }

    const newCustomer = {
      id: parseInt(generateId()),
      name,
      email,
      phone: phone || '',
      address: address || '',
      totalSpent: 0,
      orderCount: 0,
      createdAt: new Date().toISOString()
    };

    addCustomer(newCustomer);

    res.status(201).json(newCustomer);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   PUT /api/customers/:id
 * @desc    Update customer
 * @access  Public
 */
router.put('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email, phone, address } = req.body;

    // Check if customer exists
    const customer = getCustomer(id);
    if (!customer) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Customer with ID ${id} not found`
      });
    }

    // Validate email if provided
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Invalid email format'
        });
      }

      // Check for duplicate email (excluding current customer)
      const existingCustomer = getCustomerByEmail(email);
      if (existingCustomer && existingCustomer.id !== id) {
        return res.status(409).json({
          error: 'Conflict',
          message: 'A customer with this email already exists'
        });
      }
    }

    const updates = {};
    if (name !== undefined) updates.name = name;
    if (email !== undefined) updates.email = email;
    if (phone !== undefined) updates.phone = phone;
    if (address !== undefined) updates.address = address;

    const updatedCustomer = updateCustomer(id, updates);

    res.json(updatedCustomer);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   PATCH /api/customers/:id/stats
 * @desc    Update customer stats (used internally after order)
 * @access  Public
 */
router.patch('/:id/stats', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { orderTotal } = req.body;

    if (orderTotal === undefined) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Order total is required'
      });
    }

    const customer = getCustomer(id);
    if (!customer) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Customer with ID ${id} not found`
      });
    }

    const updates = {
      totalSpent: customer.totalSpent + parseFloat(orderTotal),
      orderCount: customer.orderCount + 1
    };

    const updatedCustomer = updateCustomer(id, updates);

    res.json(updatedCustomer);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   DELETE /api/customers/:id
 * @desc    Delete customer
 * @access  Public
 */
router.delete('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);

    // Check if customer exists
    const customer = getCustomer(id);
    if (!customer) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Customer with ID ${id} not found`
      });
    }

    // Check if customer has orders
    const { getOrders } = require('../data');
    const customerOrders = getOrders().filter(o => o.customerId === id);

    if (customerOrders.length > 0) {
      return res.status(400).json({
        error: 'Bad Request',
        message: `Cannot delete customer. ${customerOrders.length} order(s) are associated with this customer`
      });
    }

    deleteCustomer(id);

    res.json({
      message: 'Customer deleted successfully',
      deletedCustomer: customer
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

module.exports = router;
