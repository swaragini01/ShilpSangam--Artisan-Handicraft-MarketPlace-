import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct
} from "../services/productService.js";
import { uploadFiles } from "../utils/uploadFiles.js";

export const addProduct = async (req, res, next) => {
  try {
    const images = req.files?.length
      ? await uploadFiles(req.files, "artisan-marketplace/products")
      : req.body.images;
    const payload = { ...req.body };
    if (images !== undefined) payload.images = images;

    const product = await createProduct(req.user._id, payload);
    res.status(201).json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const products = await getAllProducts(req.query);
    res.json({ success: true, count: products.length, products });
  } catch (error) {
    next(error);
  }
};

export const getProduct = async (req, res, next) => {
  try {
    const product = await getProductById(req.params.id);
    res.json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

export const editProduct = async (req, res, next) => {
  try {
    const productId = req.params.id || req.body.productId;
    const images = req.files?.length
      ? await uploadFiles(req.files, "artisan-marketplace/products")
      : req.body.images;
    const payload = { ...req.body };
    if (images !== undefined) payload.images = images;

    const product = await updateProduct(req.user, productId, payload);
    res.json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

export const removeProduct = async (req, res, next) => {
  try {
    const productId = req.params.id || req.body.productId;
    const product = await deleteProduct(req.user, productId);
    res.json({ success: true, message: "Product deleted successfully", product });
  } catch (error) {
    next(error);
  }
};
