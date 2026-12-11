import { prisma } from "../lib/prisma.js";

// Business logic for customers: everything that touches the database.

export const getAllCustomers = () => prisma.customers.findMany({ orderBy: { customer_id: "asc" } });
export const getCustomerById = (id) => prisma.customers.findUnique({ where: { customer_id: id } });