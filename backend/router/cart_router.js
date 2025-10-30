import express from "express";
import { addToCart, removeFromCart, getCart, generateCheckout } from "../controller/cart_controller.js";
import { verifyToken } from "../middleware/middleware.js";

const router = express.Router();

router.post("/", verifyToken, addToCart);
router.delete("/:id", verifyToken, removeFromCart);
router.get("/", verifyToken, getCart);
router.post("/checkout", verifyToken, generateCheckout);

export default router;
