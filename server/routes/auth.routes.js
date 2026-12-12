import express from "express";

const router = express.Router();
import authController from "../controllers/auth.controller.js";
import { authLimiter } from "../middlewares/rateLimit.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";

router.post("/login", authLimiter, authController.login);
router.post("/send-otp", authController.sendOTP);
router.post("/verify-otp", authController.verifyOTP);
router.get("/me", authenticate, authController.getSession);

export default router;
