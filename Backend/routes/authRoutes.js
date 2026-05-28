import express from "express";
import { checkAuth, login, logout, register } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/test", (req, res) => {
    res.send("Auth route working");
});
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, checkAuth);

export default router;
