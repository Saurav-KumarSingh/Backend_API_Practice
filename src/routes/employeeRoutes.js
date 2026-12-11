import { Router } from "express";
import { getEmployee, listEmployees } from "../controllers/employeeController.js";

export const employeeRouter = Router();

employeeRouter.get("/", listEmployees);
employeeRouter.get("/:id", getEmployee);
