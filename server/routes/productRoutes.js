import express from "express";
import upload from "../middleware/upload.js";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
  getProductsByCategory,
} from "../controllers/productController.js";

const router = express.Router();

// Featured Products
router.get("/featured", getFeaturedProducts);

// Products By Category
router.get("/category/:slug", getProductsByCategory);

// Get All Products
router.get("/", getProducts);

// Get Single Product
router.get("/:id", getProductById);

// Create Product
router.post(
  "/",
  upload.array("images", 5),
  createProduct
);

// Update Product
router.put(
  "/:id",
  upload.array("images", 5),
  updateProduct
);

// Delete Product
router.delete("/:id", deleteProduct);

export default router;