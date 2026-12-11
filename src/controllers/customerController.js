import * as customerService from "../services/customerService.js";

// GET /api/v1/customers
export const listCustomers = async (_req, res) => {
  const customers = await customerService.getAllCustomers();
  res.json(customers);
}

// GET /api/v1/customers/:id
export const getCustomerById = async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Customer id must be a number" });
  }

  const customer = await customerService.getCustomerById(id);
  if (!customer) {
    return res.status(404).json({ error: `Customer ${id} not found` });
  }

  res.json(customer);
}