import * as employeeService from "../services/employeeService.js";

// GET /api/v1/employees
export const listEmployees = async (_req, res) => {
  const employees = await employeeService.getAllEmployees();
  res.json(employees);
};

// GET /api/v1/employees/:id
export const getEmployee = async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Employee id must be a number" });
  }

  const employee = await employeeService.getEmployeeById(id);
  if (!employee) {
    return res.status(404).json({ error: `Employee ${id} not found` });
  }

  res.json(employee);
};
