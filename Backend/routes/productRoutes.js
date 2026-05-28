import express from "express";
import { addProduct, editProduct, getProduct, getProducts, removeProduct } from "../controllers/productController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

router.post("/add-product", protect, authorizeRoles("artisan", "admin"), upload.array("images", 6), addProduct);
router.get("/products", getProducts);
router.get("/product/:id", getProduct);
router.put("/update-product/:id", protect, authorizeRoles("artisan", "admin"), upload.array("images", 6), editProduct);
router.put("/update-product", protect, authorizeRoles("artisan", "admin"), upload.array("images", 6), editProduct);
router.delete("/delete-product/:id", protect, authorizeRoles("artisan", "admin"), removeProduct);
router.delete("/delete-product", protect, authorizeRoles("artisan", "admin"), removeProduct);

export default router;
