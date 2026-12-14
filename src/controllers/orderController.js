import * as orderService from "../services/orderService.js";

// GET /api/v1/orders
export const listOrders = async (_req, res) => {
  const orders = await orderService.getAllOrders();
  res.json(orders);
};

// GET /api/v1/orders/:id
export const getOrder = async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Order id must be a number" });
  }

  const order = await orderService.getOrderById(id);
  if (!order) {
    return res.status(404).json({ error: `Order ${id} not found` });
  }

  res.json(order);
};
