import * as productService from "../services/productService.js";

// GET /api/v1/products
export const listProducts = async (_req, res) => {
  const products = await productService.getAllProducts();
  res.json(products);
};

// GET /api/v1/products/:id
export const getProduct = async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Product id must be a number" });
  }

  const product = await productService.getProductById(id);
  if (!product) {
    return res.status(404).json({ error: `Product ${id} not found` });
  }

  res.json(product);
};
