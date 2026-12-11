import "dotenv/config";
import { defineConfig } from "prisma/config";

// The Prisma CLI (migrate, generate) needs a connection URL.
// Build it from the same DB_* values the app uses, so .env has one source of truth.
const { DB_HOST, DB_PORT = "3306", DB_USER, DB_PASSWORD = "", DB_NAME } = process.env;
const user = encodeURIComponent(DB_USER ?? "");
const password = encodeURIComponent(DB_PASSWORD);

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: `mysql://${user}:${password}@${DB_HOST}:${DB_PORT}/${DB_NAME}`,
  },
});
