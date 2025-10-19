import jwt from 'jsonwebtoken';

const JWT_SECRET: string = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRES_IN: string = process.env.JWT_EXPIRES_IN || '7d';

// ========================================
// Generate Token - إنشاء توكن
// ========================================
export function generateToken(userId: number, email: string, role: string): string {
  const token = jwt.sign(
    {
      userId,
      email,
      role,
    },
    JWT_SECRET,
    {
      expiresIn: JWT_EXPIRES_IN as any,
    }
  );

  return token;
}

// ========================================
// Verify Token - التحقق من التوكن
// ========================================
export function verifyToken(token: string): { userId: number; email: string; role: string } | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: number;
      email: string;
      role: string;
      iat: number;
      exp: number;
    };

    return {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    };
  } catch (error) {
    return null;
  }
}

// ========================================
// Decode Token - فك التوكن (بدون التحقق)
// ========================================
export function decodeToken(token: string): { userId: number; email: string; role: string } | null {
  try {
    const decoded = jwt.decode(token) as {
      userId: number;
      email: string;
      role: string;
    };

    return decoded;
  } catch (error) {
    return null;
  }
}

export default {
  generateToken,
  verifyToken,
  decodeToken,
};