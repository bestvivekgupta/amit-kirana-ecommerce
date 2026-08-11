import express from "express";

import {
    getProfile,
    updateProfile,
    getCustomers
} from "../controllers/userController.js";

import protect from "../middleware/authMiddleware.js";


const router = express.Router();


router.get(
 "/profile",
 protect,
 getProfile
);

// Update Profile

router.put(
  "/profile",
  protect,
  updateProfile
);

router.get(
    "/customers",
    getCustomers
);



export default router;