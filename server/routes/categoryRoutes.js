import express from "express";

import categoryUpload from "../middleware/categoryUpload.js";

import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";


const router = express.Router();



// ===============================
// Create Category
// ===============================

router.post(
  "/",
  categoryUpload.single("image"),
  createCategory
);




// ===============================
// Get All Categories
// ===============================

router.get(
  "/",
  getCategories
);




// ===============================
// Get Category By ID
// ===============================

router.get(
  "/:id",
  getCategoryById
);




// ===============================
// Update Category
// ===============================

router.put(
  "/:id",
  categoryUpload.single("image"),
  updateCategory
);




// ===============================
// Delete Category
// ===============================

router.delete(
  "/:id",
  deleteCategory
);



export default router;