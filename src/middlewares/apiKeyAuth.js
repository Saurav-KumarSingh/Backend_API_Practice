import { findApiKey } from "../services/apiKeyService.js";

// Runs before every protected route.
// Header: sks-api-key: <the customer's key>
export async function apiKeyAuth(req, res, next) {
  const key = req.header("sks-api-key");
  if (!key) {
    return res.status(401).json({ message: "API key missing" });
  }

  const found = await findApiKey(key);
  if (!found || !found.is_active) {
    return res.status(401).json({ message: "Invalid API key" });
  }

  req.user = found.customer;   // routes can see who is calling
  next();
}
