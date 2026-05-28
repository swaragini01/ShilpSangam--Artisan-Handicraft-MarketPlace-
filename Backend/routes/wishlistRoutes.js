import express from "express";
import { deleteWishlistItem, listWishlist, saveWishlistItem } from "../controllers/wishlistController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protect, listWishlist);
router.post("/", protect, saveWishlistItem);
router.delete("/:productId", protect, deleteWishlistItem);

export default router;
