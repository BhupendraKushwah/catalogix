import express from "express";
import shopController from "../controllers/shop.controller.js";

const router = express.Router();

router.post("/register", shopController.createShop);

export default router;
