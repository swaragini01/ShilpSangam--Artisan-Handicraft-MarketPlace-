import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    priceAtPurchase: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    products: {
      type: [orderItemSchema],
      validate: {
        validator: (items) => items.length > 0,
        message: "Order must include at least one product"
      }
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },
    deliveryAddress: {
      fullName: { type: String, required: [true, "Delivery full name is required"], trim: true },
      phone: { type: String, required: [true, "Delivery phone is required"], trim: true },
      address: { type: String, required: [true, "Delivery address is required"], trim: true },
      city: { type: String, required: [true, "Delivery city is required"], trim: true },
      state: { type: String, required: [true, "Delivery state is required"], trim: true },
      pincode: { type: String, required: [true, "Delivery pincode is required"], trim: true },
      country: { type: String, default: "India" }
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending"
    },
    orderStatus: {
      type: String,
      enum: ["placed", "processing", "shipped", "delivered", "cancelled"],
      default: "placed"
    },
    razorpayOrderId: String,
    razorpayPaymentId: String
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
