import express from "express";
import { addStory, editStory, listStories, removeStory } from "../controllers/storyController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("artisan", "admin"), upload.array("images", 6), addStory);
router.get("/", listStories);
router.put("/:id", protect, authorizeRoles("artisan", "admin"), upload.array("images", 6), editStory);
router.delete("/:id", protect, authorizeRoles("artisan", "admin"), removeStory);

export default router;
