import express from "express";

const router = express.Router();
import authController from "../controllers/auth.controller.js";
import { authLimiter } from "../middlewares/rateLimit.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";

router.post("/login", authLimiter, authController.login);
router.post("/send-otp", authController.sendOTP);
router.post("/verify-otp", authLimiter, authController.verifyOTP);
router.get("/me", authenticate, authController.getSession);

router.post("/forgot-password", authController.forgotPassword);
router.post("/verify-reset-otp", authLimiter, authController.verifyResetOTP);
router.post("/reset-password", authLimiter, authController.resetPassword);

export default router;
