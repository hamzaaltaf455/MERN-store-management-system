const express = require('express');
const router = express.Router();
const { getSettings, updateSettings } = require('../data');

/**
 * @route   GET /api/settings
 * @desc    Get application settings
 * @access  Public
 */
router.get('/', (req, res) => {
  try {
    const settings = getSettings();
    res.json(settings);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

/**
 * @route   PUT /api/settings
 * @desc    Update application settings
 * @access  Public
 */
router.put('/', (req, res) => {
  try {
    const updates = req.body;

    // Validate numeric values
    if (updates.taxPercentage !== undefined) {
      const taxPercentage = parseFloat(updates.taxPercentage);
      if (taxPercentage < 0 || taxPercentage > 100) {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Tax percentage must be between 0 and 100'
        });
      }
      updates.taxPercentage = taxPercentage;
    }

    if (updates.lowStockThreshold !== undefined) {
      const lowStockThreshold = parseInt(updates.lowStockThreshold);
      if (lowStockThreshold < 0) {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Low stock threshold must be non-negative'
        });
      }
      updates.lowStockThreshold = lowStockThreshold;
    }

    const updatedSettings = updateSettings(updates);

    res.json(updatedSettings);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

module.exports = router;
