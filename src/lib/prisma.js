import { PrismaMariaDb } from "@prisma/adapter-mariadb";
// Prisma 7 generates its client as TypeScript. Node.js 22.18+ runs it directly,
// so this file (and the rest of the app) stays plain JavaScript.
import { PrismaClient } from "../generated/prisma/client.ts";
import { env } from "../config/env.js";

// Prisma 7 talks to MySQL through a driver adapter.
// The MariaDB adapter works with both MySQL and MariaDB servers.
// Connection details come straight from .env (DB_HOST, DB_PORT, ...).
const adapter = new PrismaMariaDb({
  host: env.DB_HOST,
  port: env.DB_PORT,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  connectionLimit: 10,
  // MySQL 8's default login method needs this when the connection isn't using SSL.
  // In production, prefer SSL (add `ssl: true` or your provider's CA certificate).
  allowPublicKeyRetrieval: true,
});

export const prisma = new PrismaClient({
  adapter,
  log: ["warn"], // errors are logged once, by the error handler
});
