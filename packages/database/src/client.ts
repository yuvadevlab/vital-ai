/**
 * @file packages/database/src/client.ts
 * @description Singleton PrismaClient with PostgreSQL driver adapter and connection pooling.
 * @module @vital-ai/database
 */

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

import rootPkg from "../../../package.json";

const connectionString =
  process.env.DATABASE_URL || `postgresql://localhost:5432/${rootPkg.name}_dev?schema=public`;

const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

declare global {
  var __vitalAiPrisma__: PrismaClient | undefined;
}

export const prisma = globalThis.__vitalAiPrisma__ || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalThis.__vitalAiPrisma__ = prisma;
}

export * from "@prisma/client";
export { PrismaClient };
