import Order from "../models/OrderModel.js";
import Product from "../models/ProductModel.js";

export const createOrder = async (userId, items, deliveryAddress) => {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Products are required to create an order");
  }
  const requiredAddressFields = ["fullName", "phone", "address", "city", "state", "pincode"];
  if (!deliveryAddress || requiredAddressFields.some((field) => !deliveryAddress[field])) {
    throw new Error("Complete delivery address is required");
  }

  const orderProducts = [];
  let totalAmount = 0;

  for (const item of items) {
    const product = await Product.findById(item.productId);

    if (!product) {
      throw new Error(`Product not found: ${item.productId}`);
    }

    if (product.stock < item.quantity) {
      throw new Error(`Insufficient stock for ${product.title}`);
    }

    const quantity = Number(item.quantity);
    totalAmount += product.price * quantity;
    orderProducts.push({
      productId: product._id,
      quantity,
      priceAtPurchase: product.price
    });
  }

  const order = await Order.create({
    userId,
    products: orderProducts,
    totalAmount,
    deliveryAddress
  });

  for (const item of orderProducts) {
    await Product.findByIdAndUpdate(item.productId, { $inc: { stock: -item.quantity } });
  }

  return order.populate("products.productId", "title price images");
};

export const getMyOrders = async (userId) => {
  return Order.find({ userId }).populate("products.productId", "title price images stock").sort("-createdAt");
};

export const getAllOrders = async () => {
  return Order.find()
    .populate("userId", "name email phone")
    .populate("products.productId", "title price images stock")
    .sort("-createdAt");
};

export const updateOrderStatus = async (orderId, orderStatus) => {
  const order = await Order.findByIdAndUpdate(orderId, { orderStatus }, { new: true, runValidators: true });

  if (!order) {
    throw new Error("Order not found");
  }

  return order;
};
