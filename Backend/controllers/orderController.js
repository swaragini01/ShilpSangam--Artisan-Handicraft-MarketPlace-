import { createOrder, getAllOrders, getMyOrders, updateOrderStatus } from "../services/orderService.js";

export const createOrderController = async (req, res, next) => {
  try {
    const order = await createOrder(req.user._id, req.body.products, req.body.deliveryAddress);
    res.status(201).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

export const getMyOrdersController = async (req, res, next) => {
  try {
    const orders = await getMyOrders(req.user._id);
    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    next(error);
  }
};

export const getAllOrdersController = async (req, res, next) => {
  try {
    const orders = await getAllOrders();
    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatusController = async (req, res, next) => {
  try {
    const order = await updateOrderStatus(req.params.id, req.body.orderStatus);
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};
