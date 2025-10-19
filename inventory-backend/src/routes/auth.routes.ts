import { Router, Request, Response } from 'express';
import { registerSchema, loginSchema } from '../validators/auth.validator';
import { registerUser, loginUser, getUserProfile } from '../services/auth.service';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// ========================================
// POST /api/auth/register - التسجيل
// ========================================
router.post('/register', async (req: Request, res: Response) => {
  try {
    // التحقق من البيانات
    const validatedData = registerSchema.parse(req.body);

    // استدعاء الخدمة
    const result = await registerUser(validatedData);

    res.status(201).json(result);
  } catch (error: any) {
    // خطأ في التحقق
    if (error.name === 'ZodError') {
      return res.status(400).json({
        success: false,
        error: 'بيانات غير صحيحة',
        details: error.errors,
      });
    }

    // أخطاء أخرى
    res.status(400).json({
      success: false,
      error: 'فشل التسجيل',
      message: error.message,
    });
  }
});

// ========================================
// POST /api/auth/login - الدخول
// ========================================
router.post('/login', async (req: Request, res: Response) => {
  try {
    // التحقق من البيانات
    const validatedData = loginSchema.parse(req.body);

    // استدعاء الخدمة
    const result = await loginUser(validatedData);

    res.status(200).json(result);
  } catch (error: any) {
    // خطأ في التحقق
    if (error.name === 'ZodError') {
      return res.status(400).json({
        success: false,
        error: 'بيانات غير صحيحة',
        details: error.errors,
      });
    }

    // أخطاء أخرى
    res.status(401).json({
      success: false,
      error: 'فشل الدخول',
      message: error.message,
    });
  }
});

// ========================================
// GET /api/auth/profile - الحصول على الملف الشخصي
// ========================================
router.get('/profile', authenticate, async (req: Request, res: Response) => {
  try {
    // الحصول على معرف المستخدم من التوكن
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'لم يتم العثور على معرف المستخدم',
      });
    }

    // استدعاء الخدمة
    const result = await getUserProfile(userId);

    res.status(200).json(result);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'خطأ في الخادم',
      message: error.message,
    });
  }
});

export default router;