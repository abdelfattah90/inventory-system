import { Router } from 'express';
import authRoutes from './auth.routes';

const router = Router();

// ========================================
// Routes Prefix
// ========================================

// Auth Routes
router.use('/auth', authRoutes);

// TODO: سيتم إضافة routes أخرى لاحقاً
// router.use('/products', productRoutes);
// router.use('/orders', orderRoutes);
// router.use('/categories', categoryRoutes);

export default router;