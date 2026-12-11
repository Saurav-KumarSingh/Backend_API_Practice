import { Router } from "express";
import { listCustomers } from "../controllers/customerController.js";
export const customerRouter = Router();

customerRouter.get("/", listCustomers);