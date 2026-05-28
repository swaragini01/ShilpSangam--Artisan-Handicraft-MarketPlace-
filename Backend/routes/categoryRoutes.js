import express from "express";
import { addCategory, editCategory, listCategories, removeCategory } from "../controllers/categoryController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("admin"), addCategory);
router.get("/", listCategories);
router.put("/:id", protect, authorizeRoles("admin"), editCategory);
router.delete("/:id", protect, authorizeRoles("admin"), removeCategory);

export default router;
