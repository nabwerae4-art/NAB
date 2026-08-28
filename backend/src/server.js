import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { prisma } from './db.js';
import { auth, roles } from './auth.js';
import { tenant } from './tenant.js';
import authRoutes from './routes/auth.js';
import schoolRoutes from './routes/schools.js';
import coreRoutes from './routes/core.js';
import advancedRoutes from './routes/advanced.js';

const app = express();
const configuredOrigins = (process.env.CORS_ORIGIN || '').split(',').map(x => x.trim()).filter(Boolean);

app.use(cors({
  origin(origin, cb) {
    if (!origin || configuredOrigins.length === 0 || configuredOrigins.includes(origin)) return cb(null, true);
    return cb(null, false);
  },
  credentials: true
}));
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ ok: true, service: 'ZUBI API', database: 'connected' });
  } catch (error) {
    console.error('Health database check failed:', error);
    res.status(503).json({ ok: false, service: 'ZUBI API', database: 'disconnected', error: 'Database unavailable' });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/schools', auth, roles('SUPER_ADMIN'), schoolRoutes);
app.use('/api', auth, tenant, coreRoutes);
app.use('/api', auth, tenant, advancedRoutes);

app.use((err, _req, res, _next) => {
  console.error('Unhandled API error:', err);
  res.status(500).json({ error: 'Server error. Check the ZUBI API logs.' });
});

const port = Number(process.env.PORT || 10000);
app.listen(port, '0.0.0.0', () => console.log(`ZUBI API listening on ${port}`));
