import express from "express";
import authRoute from "./auth.routes.js";
import shopRoute from "./shop.routes.js";

const router = express.Router();

router.use("/auth", authRoute);
router.use("/shop", shopRoute);


export default router;
