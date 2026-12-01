import express from "express";

const router = express.Router();
import authController from "../controllers/auth.controller.js";
import { authLimiter } from "../middlewares/rateLimit.middleware.js";

router.post("/login", authLimiter, authController.login);

export default router;
