import 'dotenv/config';
import { prisma } from '../src/db.js';

// Super Admin uses a single login ID; no password is required.
const loginId = process.env.SUPER_ADMIN_LOGIN_ID || '36641178@#';

await prisma.superAdmin.upsert({
  where: { username: loginId },
  update: { passwordHash: null },
  create: { username: loginId, passwordHash: null },
});

// Remove the old default Super Admin ID if it exists.
await prisma.superAdmin.deleteMany({ where: { username: { not: loginId } } });

console.log(`Super admin ready: ${loginId} (passwordless)`);
await prisma.$disconnect();
