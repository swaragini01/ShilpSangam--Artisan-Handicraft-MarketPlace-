import Artisan from "../models/ArtisanModel.js";
import Product from "../models/ProductModel.js";
import { ApiFeatures } from "../utils/apiFeatures.js";

export const createProduct = async (userId, data) => {
  const artisan = await Artisan.findOne({ userId });

  if (!artisan) {
    throw new Error("Create an artisan profile before adding products");
  }

  if (artisan.kycStatus !== "approved") {
    throw new Error("KYC approval is required before adding products");
  }

  return Product.create({ ...data, artisanId: artisan._id });
};

export const getAllProducts = async (filters) => {
  const features = new ApiFeatures(
    Product.find().populate("category", "name description").populate({
      path: "artisanId",
      select: "shopName location kycStatus userId",
      populate: { path: "userId", select: "name email" }
    }),
    filters
  )
    .search()
    .filter()
    .sort()
    .limitFields()
    .paginate();

  return features.query;
};

export const getProductById = async (id) => {
  const product = await Product.findById(id)
    .populate("category", "name description")
    .populate({
      path: "artisanId",
      select: "shopName bio location kycStatus userId",
      populate: { path: "userId", select: "name email phone" }
    });

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};

export const updateProduct = async (user, productId, data) => {
  const product = await Product.findById(productId);

  if (!product) {
    throw new Error("Product not found");
  }

  if (user.role !== "admin") {
    const artisan = await Artisan.findOne({ userId: user._id });
    if (!artisan || product.artisanId.toString() !== artisan._id.toString()) {
      throw new Error("You can update only your own products");
    }
  }

  Object.assign(product, data);
  return product.save();
};

export const deleteProduct = async (user, productId) => {
  const product = await Product.findById(productId);

  if (!product) {
    throw new Error("Product not found");
  }

  if (user.role !== "admin") {
    const artisan = await Artisan.findOne({ userId: user._id });
    if (!artisan || product.artisanId.toString() !== artisan._id.toString()) {
      throw new Error("You can delete only your own products");
    }
  }

  await product.deleteOne();
  return product;
};
