import * as apiKeyService from "../services/apiKeyService.js";

// POST /api/v1/api-keys    Body: { "customer_id": 1 }   → one key per customer
export const createApiKey = async (req, res) => {
  const customerId = Number(req.body?.customer_id);
  if (!Number.isInteger(customerId)) {
    return res.status(400).json({ error: "customer_id must be a number" });
  }

  const result = await apiKeyService.createApiKey(customerId);
  if (result.error === "NOT_FOUND") {
    return res.status(404).json({ error: `Customer ${customerId} not found` });
  }
  if (result.error === "ALREADY_EXISTS") {
    return res.json({ message: "API key already exists" });
  }

  res.status(201).json({ api_key: result.apiKey });
};

// GET /api/v1/api-keys/:customerId   → that customer's key
export const getApiKey = async (req, res) => {
  const customerId = Number(req.params.customerId);
  if (!Number.isInteger(customerId)) {
    return res.status(400).json({ error: "customer_id must be a number" });
  }

  const key = await apiKeyService.getApiKey(customerId);
  if (!key) {
    return res.status(404).json({ error: `Customer ${customerId} has no API key` });
  }

  res.json(key);
};
