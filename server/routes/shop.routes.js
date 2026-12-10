import express from "express";
import shopController from "../controllers/shop.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";
import validateShop from "../middlewares/shop.middleware.js";

const router = express.Router();

// Public registration
router.post("/register", shopController.createShop);

// Authenticated OWNER routes
router.use(authenticate, authorizeRoles("OWNER"), validateShop);

// Items
router.post("/items", shopController.createShopItems);

// Categories
router.post("/categories", shopController.createCategory);
router.get("/categories", shopController.getCategories);
router.put("/categories/reorder", shopController.updateCategoryOrder);
router.patch("/categories/:categoryId", shopController.updateCategory);
router.delete("/categories/:categoryId", shopController.deleteCategory);

export default router;