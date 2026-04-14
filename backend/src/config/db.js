// ═══════════════════════════════════════════════════
// src/config/db.js
// Conexión a PostgreSQL usando Prisma
// ═══════════════════════════════════════════════════
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
module.exports = prisma;