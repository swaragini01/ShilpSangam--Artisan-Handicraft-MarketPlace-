import express from "express";
import {
  applyKycController,
  getAllArtisansController,
  getProfileController,
  updateKycStatusController,
  updateProfileController
} from "../controllers/artisanController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

router.post(
  "/apply-kyc",
  protect,
  upload.fields([
    { name: "aadharImage", maxCount: 1 },
    { name: "panImage", maxCount: 1 }
  ]),
  applyKycController
);
router.get("/profile", protect, authorizeRoles("artisan", "admin"), getProfileController);
router.put("/update", protect, authorizeRoles("artisan", "admin"), updateProfileController);
router.get("/all-artisans", getAllArtisansController);
router.put("/kyc/:id", protect, authorizeRoles("admin"), updateKycStatusController);

export default router;
