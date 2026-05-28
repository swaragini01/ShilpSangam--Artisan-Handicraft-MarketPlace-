import crypto from "crypto";
import Razorpay from "razorpay";
import Order from "../models/OrderModel.js";

const getRazorpayInstance = () => {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    throw new Error("Razorpay credentials are missing in environment variables");
  }

  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
};

export const createRazorpayOrder = async ({ amount, currency = "INR", receipt }) => {
  if (!amount || amount <= 0) {
    throw new Error("A valid amount is required");
  }

  const razorpay = getRazorpayInstance();
  return razorpay.orders.create({
    amount: Math.round(Number(amount) * 100),
    currency,
    receipt: receipt || `receipt_${Date.now()}`
  });
};

export const verifyPayment = async (data) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = data;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    throw new Error("Payment verification details are required");
  }

  const body = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  const isAuthentic = expectedSignature === razorpay_signature;

  if (!isAuthentic) {
    throw new Error("Payment verification failed");
  }

  let order = null;
  if (orderId) {
    order = await Order.findByIdAndUpdate(
      orderId,
      {
        paymentStatus: "paid",
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id
      },
      { new: true }
    );
  }

  return { verified: true, order };
};
