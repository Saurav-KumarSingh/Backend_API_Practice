import { prisma } from "../lib/prisma.js";

// Business logic for orders: everything that touches the database.

export const getAllOrders = () => prisma.orders.findMany({ orderBy: { order_id: "asc" } });

export const getOrderById = (id) => prisma.orders.findUnique({ where: { order_id: id } });
