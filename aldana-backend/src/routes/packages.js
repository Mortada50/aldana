/**
 * src/routes/packages.js
 * مسار جلب الباقات العامة لجميع واجهات الموقع
 */
const express = require('express');
const router = express.Router();
const { getPublicPackages } = require('../controllers/pricingController');

// GET /api/packages
router.get('/', getPublicPackages);

module.exports = router;
