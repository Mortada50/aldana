/**
 * src/routes/orders.js
 * POST /api/orders — طلبات حجز المواقع (من booking.html)
 */
const express = require('express');
const router = express.Router();
const { createOrder, getOrders, getOrder } = require('../controllers/ordersController');
const { validateOrder } = require('../middleware/validators');
const upload = require('../middleware/upload');

// POST /api/orders — إنشاء طلب حجز جديد
router.post('/', upload.array('files', 10), validateOrder, createOrder);

// GET /api/orders — جلب جميع الطلبات (للاستخدام الإداري مستقبلاً)
router.get('/', getOrders);

// GET /api/orders/:id — جلب طلب بعينه
router.get('/:id', getOrder);

module.exports = router;
