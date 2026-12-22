import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { prisma } from "./lib/prisma.js";
import { customerRouter } from "./routes/customerRoutes.js";
import { employeeRouter } from "./routes/employeeRoutes.js";
import { orderRouter } from "./routes/orderRoutes.js";
import { productRouter } from "./routes/productRoutes.js";
import { apiKeyRouter } from "./routes/apiKeyRoutes.js";
import { apiKeyAuth } from "./middlewares/apiKeyAuth.js";

// The Express app is built here and started in server.js.
export const app = express();

app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json({ limit: "1mb" }));

// Health check: confirms the API is up and the database answers.
app.get("/api/v1/health", async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ status: "ok", database: "up", time: new Date().toISOString() });
});

// Create / view API keys. Must stay ABOVE apiKeyAuth.
app.use("/api/v1/api-keys", apiKeyRouter);

// Every /api route below this line needs a valid API key.
app.use("/api", apiKeyAuth);
app.use("/api/v1/employees", employeeRouter);
app.use("/api/v1/customers", customerRouter);
app.use("/api/v1/products", productRouter);
app.use("/api/v1/orders", orderRouter);

// Any other URL: 404.
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

// Errors thrown in a route end up here. Express needs all 4 arguments.
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});
