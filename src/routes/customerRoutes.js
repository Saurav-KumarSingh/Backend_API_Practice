import { Router } from "express";
import { listCustomers,getCustomerById } from "../controllers/customerController.js";
export const customerRouter = Router();

customerRouter.get("/", listCustomers);
customerRouter.get("/:id", getCustomerById);