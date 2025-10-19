import { z } from 'zod';

// ========================================
// Register Validator - التحقق من البيانات عند التسجيل
// ========================================
export const registerSchema = z.object({
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  name: z.string().min(3, 'الاسم يجب أن يكون 3 أحرف على الأقل').max(100, 'الاسم طويل جداً'),
  password: z.string()
    .min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل')
    .max(100, 'كلمة المرور طويلة جداً'),
});

export type RegisterRequest = z.infer<typeof registerSchema>;

// ========================================
// Login Validator - التحقق من بيانات الدخول
// ========================================
export const loginSchema = z.object({
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  password: z.string().min(1, 'كلمة المرور مطلوبة'),
});

export type LoginRequest = z.infer<typeof loginSchema>;

// ========================================
// Response Types
// ========================================
export type AuthResponse = {
  success: boolean;
  message: string;
  data?: {
    token: string;
    user: {
      id: number;
      email: string;
      name: string;
      role: string;
    };
  };
  error?: string;
};

export default {
  registerSchema,
  loginSchema,
};