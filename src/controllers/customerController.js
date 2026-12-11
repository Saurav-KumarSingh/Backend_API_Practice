import * as customerService from "../services/customerService.js";

// GET /api/v1/customers
export const listCustomers = async (_req, res) => {
  const customers = await customerService.getAllCustomers();
  res.json(customers);
}