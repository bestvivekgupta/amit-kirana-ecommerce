import express from "express";

import {
 getCart,
 addToCart,
 removeFromCart,
 updateCartQuantity,
 clearCart
} from "../controllers/cartController.js";

import protect from "../middleware/authMiddleware.js";


const router = express.Router();



// Get User Cart
router.get(
  "/",
  protect,
  getCart
);



// Add Product To Cart
router.post(
  "/",
  protect,
  addToCart
);



// Remove Product
router.delete(
  "/:productId",
  protect,
  removeFromCart
);

// Clear Cart

router.delete(
  "/clear",
  protect,
  clearCart
);


// Update Quantity

router.put(
  "/:productId",
  protect,
  updateCartQuantity
);



export default router;