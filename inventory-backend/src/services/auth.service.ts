import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import { generateToken } from '../utils/jwt.util';
import { RegisterRequest, LoginRequest } from '../validators/auth.validator';

const prisma = new PrismaClient();

// ========================================
// Register Service - خدمة التسجيل
// ========================================
export async function registerUser(data: RegisterRequest) {
  try {
    // التحقق من وجود المستخدم
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new Error('البريد الإلكتروني مسجل بالفعل');
    }

    // تشفير كلمة المرور
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // إنشاء المستخدم
    const user = await prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
        password: hashedPassword,
        role: 'USER', // الدور الافتراضي
      },
    });

    // إنشاء التوكن
    const token = generateToken(user.id, user.email, user.role);

    return {
      success: true,
      message: 'تم التسجيل بنجاح',
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
    };
  } catch (error: any) {
    throw new Error(error.message || 'حدث خطأ أثناء التسجيل');
  }
}

// ========================================
// Login Service - خدمة الدخول
// ========================================
export async function loginUser(data: LoginRequest) {
  try {
    // البحث عن المستخدم
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }

    // التحقق من كلمة المرور
    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }

    // إنشاء التوكن
    const token = generateToken(user.id, user.email, user.role);

    return {
      success: true,
      message: 'تم الدخول بنجاح',
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
    };
  } catch (error: any) {
    throw new Error(error.message || 'حدث خطأ أثناء الدخول');
  }
}

// ========================================
// Get User Profile - الحصول على بيانات المستخدم
// ========================================
export async function getUserProfile(userId: number) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new Error('المستخدم غير موجود');
    }

    return {
      success: true,
      data: user,
    };
  } catch (error: any) {
    throw new Error(error.message || 'حدث خطأ في الحصول على البيانات');
  }
}

export default {
  registerUser,
  loginUser,
  getUserProfile,
};