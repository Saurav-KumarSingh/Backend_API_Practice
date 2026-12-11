import { prisma } from "../lib/prisma.js";

// Business logic for employees: everything that touches the database.

export const getAllEmployees = () => prisma.employees.findMany({ orderBy: { emp_id: "asc" } });

export const getEmployeeById = (id) => prisma.employees.findUnique({ where: { emp_id: id } });
