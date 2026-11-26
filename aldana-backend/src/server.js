/**
 * src/server.js — نقطة الدخول الرئيسية للخادم
 */
require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 ALDANA Backend يعمل على المنفذ ${PORT}`);
  console.log(`   البيئة: ${process.env.NODE_ENV || 'development'}`);
  console.log(`   الرابط: http://localhost:${PORT}\n`);
});
