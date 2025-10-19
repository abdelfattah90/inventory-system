import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.util';

// ========================================
// تعريف User في Request
// ========================================
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: number;
        email: string;
        role: string;
      };
    }
  }
}

// ========================================
// Authenticate Middleware - التحقق من التوكن
// ========================================
export function authenticate(req: Request, res: Response, next: NextFunction) {
  try {
    // الحصول على التوكن من الـ Header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'لم يتم توفير توكن',
      });
    }

    // استخراج التوكن
    const token = authHeader.substring(7); // "Bearer " = 7 أحرف

    // التحقق من صحة التوكن
    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'التوكن غير صالح أو منتهي الصلاحية',
      });
    }

    // إضافة بيانات المستخدم إلى الـ Request
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'حدث خطأ في التحقق من التوكن',
    });
  }
}

// ========================================
// Authorize Middleware - التحقق من الصلاحيات
// ========================================
export function authorize(...allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    // التحقق من وجود المستخدم
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'يجب تسجيل الدخول أولاً',
      });
    }

    // التحقق من الدور
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: 'ليس لديك صلاحيات كافية',
      });
    }

    next();
  };
}

export default {
  authenticate,
  authorize,
};