/**
 * src/routes/aiRequests.js
 * POST /api/ai-requests — طلبات حلول الذكاء الاصطناعي مع دعم رفع الملفات والتصاميم
 */
const express = require('express');
const router = express.Router();
const { createAIRequest, getAIRequests } = require('../controllers/aiRequestsController');
const { validateAIRequest } = require('../middleware/validators');
const upload = require('../middleware/upload');

// POST /api/ai-requests — إنشاء طلب ذكاء اصطناعي جديد مع إمكانية إرفاق ملفات
router.post('/', upload.array('files', 10), validateAIRequest, createAIRequest);

// GET /api/ai-requests — جلب جميع الطلبات
router.get('/', getAIRequests);

module.exports = router;
