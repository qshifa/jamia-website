import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this';

export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
}

export function generateToken(user: User): string {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token: string): User | null {
  try {
    return jwt.verify(token, JWT_SECRET) as User;
  } catch (error) {
    return null;
  }
}

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}

export function isAuthenticated(req: any): User | null {
  try {
    // Try to get authorization header from various sources
    let authHeader;
    
    // Next.js App Router - headers from request
    if (req.headers) {
      if (typeof req.headers.get === 'function') {
        // Headers object with .get() method
        authHeader = req.headers.get('authorization') || req.headers.get('Authorization');
      } else {
        // Plain object
        authHeader = req.headers.authorization || req.headers.Authorization;
      }
    }
    
    if (!authHeader) {
      return null;
    }
    
    const token = authHeader.replace('Bearer ', '').replace('bearer ', '').trim();
    if (!token) {
      return null;
    }
    
    return verifyToken(token);
  } catch (error) {
    console.error('Auth error:', error);
    return null;
  }
}
