import * as customerService from "../services/customerService.js";

// GET /api/v1/customers
export const listCustomers = async (_req, res) => {
  const customers = await customerService.getAllCustomers();
  res.json(customers);
}

// GET /api/v1/customers/:id
export const getCustomerById = async (req, res) => {
  const id = Number(req.params.id);

  const customer = await customerService.getCustomerById(id);
  res.json(customer);
}