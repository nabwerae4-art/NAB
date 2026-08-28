import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const secret = () => {
  const value = String(process.env.JWT_SECRET || '').trim();
  if (!value) throw new Error('JWT_SECRET is not configured on the server');
  return value;
};

export const hash = p => bcrypt.hash(p, 12);
export const compare = (p, h) => bcrypt.compare(p, h);
export const sign = u => jwt.sign({ id: u.id, role: u.role, schoolId: u.schoolId || null }, secret(), { expiresIn: '8h' });

export function auth(req, res, next) {
  const h = req.headers.authorization || '';
  if (!h.startsWith('Bearer ')) return res.status(401).json({ error: 'Authentication required' });
  try {
    req.user = jwt.verify(h.slice(7), secret());
    next();
  } catch (e) {
    console.error('JWT verification failed:', e.message);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

export const roles = (...allowed) => (req, res, next) => allowed.includes(req.user.role) ? next() : res.status(403).json({ error: 'Permission denied' });
export function schoolBlock(req, res, next) {
  if (req.user.role === 'SUPER_ADMIN') return next();
  if (req.user.schoolId) return next();
  return res.status(403).json({ error: 'School context required' });
}
