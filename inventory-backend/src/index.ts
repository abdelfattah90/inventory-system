import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

import routes from './routes';

// تحميل متغيرات البيئة
dotenv.config();

// إنشاء تطبيق Express
const app: Express = express();
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || 'localhost';

// ========================================
// Middleware - القبل الوسيط
// ========================================

// Security Middleware
app.use(helmet());

// CORS Middleware
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Logging Middleware
app.use(morgan('dev'));

// Body Parser Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// ========================================
// Routes - المسارات
// ========================================

// Health Check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Welcome Route
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'مرحباً بك في نظام إدارة المخازن والحسابات',
    version: '1.0.0',
    documentation: '/api/docs',
  });
});

// API Routes
app.use('/api', routes);

// ========================================
// Error Handling - معالجة الأخطاء
// ========================================

// 404 Not Found
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: `المسار ${req.method} ${req.path} غير موجود`,
    path: req.path,
  });
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('❌ Error:', err);

  res.status(err.status || 500).json({
    success: false,
    error: err.name || 'Internal Server Error',
    message: err.message || 'حدث خطأ في الخادم',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// ========================================
// Start Server - بدء الخادم
// ========================================

app.listen(PORT, () => {
  console.log('');
  console.log('╔════════════════════════════════════════╗');
  console.log('║   🚀 Inventory System Backend Server   ║');
  console.log('╚════════════════════════════════════════╝');
  console.log('');
  console.log(`✅ Server is running on http://${HOST}:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🏥 Health Check: http://${HOST}:${PORT}/api/health`);
  console.log('');
});

export default app;