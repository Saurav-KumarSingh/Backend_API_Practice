import "dotenv/config";

// Read settings from .env once. Stop the app if the database URL is missing.
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is missing. Add it to the .env file.");
  process.exit(1);
}

export const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: Number(process.env.PORT) || 3000,
  DATABASE_URL: process.env.DATABASE_URL,
  CORS_ORIGIN: process.env.CORS_ORIGIN || "*",
};
