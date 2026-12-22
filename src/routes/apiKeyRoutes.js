import { Router } from "express";
import { createApiKey, getApiKey } from "../controllers/apiKeyController.js";
export const apiKeyRouter = Router();

apiKeyRouter.post("/", createApiKey);
apiKeyRouter.get("/:customerId", getApiKey);
