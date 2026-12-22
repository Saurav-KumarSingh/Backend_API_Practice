import crypto from "node:crypto";
import { prisma } from "../lib/prisma.js";

// Business logic for API keys: everything that touches the database.
// Each key is saved twice:
//   key_hash      → one-way hash, used to check a key quickly on every request
//   key_encrypted → encrypted with ENCRYPTION_KEY (.env), so the key can be shown again

const hash = (key) => crypto.createHash("sha256").update(key).digest("hex");

// The 32-byte secret from .env that locks and unlocks the keys.
const secret = () => {
  const value = process.env.ENCRYPTION_KEY ?? "";
  if (!/^[0-9a-f]{64}$/i.test(value)) {
    throw new Error("ENCRYPTION_KEY in .env must be 64 hex characters");
  }
  return Buffer.from(value, "hex");
};

// Lock: key → "iv:tag:encrypted" (AES-256-GCM)
const encrypt = (text) => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", secret(), iv);
  const encrypted = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), encrypted].map((b) => b.toString("hex")).join(":");
};

// Unlock: "iv:tag:encrypted" → key
const decrypt = (stored) => {
  const [iv, tag, encrypted] = stored.split(":").map((part) => Buffer.from(part, "hex"));
  const decipher = crypto.createDecipheriv("aes-256-gcm", secret(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
};

// Creates the key for a customer (one key per customer).
// Returns { apiKey }, or { error: "NOT_FOUND" | "ALREADY_EXISTS" }.
export const createApiKey = async (customerId) => {
  const customer = await prisma.customers.findUnique({
    where: { customer_id: customerId },
    include: { api_key: true },
  });
  if (!customer) return { error: "NOT_FOUND" };
  if (customer.api_key) return { error: "ALREADY_EXISTS" };

  const apiKey = "sk_" + crypto.randomBytes(24).toString("hex");
  await prisma.api_keys.create({
    data: { customer_id: customerId, key_hash: hash(apiKey), key_encrypted: encrypt(apiKey) },
  });
  return { apiKey };
};

// Gets a customer's key with the real key unlocked, or null if they have none.
export const getApiKey = async (customerId) => {
  const k = await prisma.api_keys.findUnique({ where: { customer_id: customerId } });
  if (!k) return null;
  return {
    id: k.id,
    customer_id: k.customer_id,
    api_key: decrypt(k.key_encrypted),
    is_active: k.is_active,
    created_at: k.created_at,
  };
};

// Finds the key record (with its customer) for a real key, or null.
export const findApiKey = (key) =>
  prisma.api_keys.findUnique({
    where: { key_hash: hash(key) },
    include: { customer: true },
  });
