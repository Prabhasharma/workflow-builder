// Lazily require @prisma/client to avoid type issues when package isn't installed during edits
const pkg: any = require('@prisma/client');
const PrismaClientAny = pkg && pkg.PrismaClient ? pkg.PrismaClient : null;

declare global {
  // eslint-disable-next-line no-var
  var prisma: any | undefined;
}

export const prisma = global.prisma ?? (PrismaClientAny ? new PrismaClientAny() : null);

if (process.env.NODE_ENV !== 'production' && PrismaClientAny) global.prisma = prisma;
