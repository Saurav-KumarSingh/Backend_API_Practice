import { Router } from "express";
import { getOrder, listOrders } from "../controllers/orderController.js";

export const orderRouter = Router();

orderRouter.get("/", listOrders);
orderRouter.get("/:id", getOrder);
