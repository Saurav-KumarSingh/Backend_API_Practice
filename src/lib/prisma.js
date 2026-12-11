import { PrismaMariaDb } from "@prisma/adapter-mariadb";
// Prisma 7 generates its client as TypeScript. Node.js 22.18+ runs it directly,
// so this file (and the rest of the app) stays plain JavaScript.
import { PrismaClient } from "../generated/prisma/client.ts";
import { env } from "../config/env.js";

// Prisma 7 talks to MySQL through a driver adapter.
// The MariaDB adapter works with both MySQL and MariaDB servers.
const url = new URL(env.DATABASE_URL);

const adapter = new PrismaMariaDb({
  host: url.hostname,
  port: Number(url.port || 3306),
  user: decodeURIComponent(url.username),
  password: decodeURIComponent(url.password),
  database: url.pathname.slice(1),
  connectionLimit: 10,
  // MySQL 8's default login method needs this when the connection isn't using SSL.
  // In production, prefer SSL (add `ssl: true` or your provider's CA certificate).
  allowPublicKeyRetrieval: true,
});

export const prisma = new PrismaClient({
  adapter,
  log: ["warn"], // errors are logged once, by the error handler
});
