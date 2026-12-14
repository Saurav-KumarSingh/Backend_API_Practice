import { prisma } from "../lib/prisma.js";

// Business logic for products: everything that touches the database.

export const getAllProducts = () => prisma.products.findMany({ orderBy: { product_id: "asc" } });

export const getProductById = (id) => prisma.products.findUnique({ where: { product_id: id } });
