/**
 * src/routes/applications.js
 * POST /api/applications — طلبات مشاريع التطبيقات (من start.html)
 */
const express = require('express');
const router = express.Router();
const { createApplication, getApplications, getApplication } = require('../controllers/applicationsController');
const { validateApplication } = require('../middleware/validators');
const upload = require('../middleware/upload');

// POST /api/applications — إنشاء طلب تطبيق جديد
router.post('/', upload.array('files', 10), validateApplication, createApplication);

// GET /api/applications — جلب جميع الطلبات
router.get('/', getApplications);

// GET /api/applications/:id — جلب طلب بعينه
router.get('/:id', getApplication);

module.exports = router;
