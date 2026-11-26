/**
 * src/app.js — إعداد تطبيق Express
 */
const express = require('express');
const cors = require('cors');
const path = require('path');

const ordersRouter = require('./routes/orders');
const applicationsRouter = require('./routes/applications');
const aiRequestsRouter = require('./routes/aiRequests');
const packagesRouter = require('./routes/packages');
const adminRouter = require('./routes/admin');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// ============================================================
// CORS — السماح بطلبات من Frontend
// ============================================================
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

// ============================================================
// Parsers
// ============================================================
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ============================================================
// الملفات المرفوعة — تُخدَّم كـ static
// ============================================================
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// ============================================================
// Health Check
// ============================================================
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ALDANA Backend',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || 'development',
  });
});

// ============================================================
// Routes
// ============================================================
app.use('/api/orders', ordersRouter);
app.use('/api/applications', applicationsRouter);
app.use('/api/ai-requests', aiRequestsRouter);
app.use('/api/packages', packagesRouter);
app.use('/api/admin', adminRouter);

// ============================================================
// 404 + Error Handler
// ============================================================
app.use(notFound);
app.use(errorHandler);

module.exports = app;
