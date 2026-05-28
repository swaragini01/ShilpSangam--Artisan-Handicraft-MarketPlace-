import express from "express";
import {
  createRazorpayOrderController,
  verifyPaymentController
} from "../controllers/paymentController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/create-razorpay-order", protect, createRazorpayOrderController);
router.post("/verify-payment", protect, verifyPaymentController);

export default router;
