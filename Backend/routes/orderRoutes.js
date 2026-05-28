import express from "express";
import {
  createOrderController,
  getAllOrdersController,
  getMyOrdersController,
  updateOrderStatusController
} from "../controllers/orderController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post("/create-order", protect, createOrderController);
router.get("/my-orders", protect, getMyOrdersController);
router.get("/all-orders", protect, authorizeRoles("admin"), getAllOrdersController);
router.put("/status/:id", protect, authorizeRoles("admin"), updateOrderStatusController);

export default router;
