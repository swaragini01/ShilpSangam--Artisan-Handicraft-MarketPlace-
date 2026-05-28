import { createRazorpayOrder, verifyPayment } from "../services/paymentService.js";

export const createRazorpayOrderController = async (req, res, next) => {
  try {
    const razorpayOrder = await createRazorpayOrder(req.body);
    res.status(201).json({ success: true, razorpayOrder });
  } catch (error) {
    next(error);
  }
};

export const verifyPaymentController = async (req, res, next) => {
  try {
    const result = await verifyPayment(req.body);
    res.json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};
