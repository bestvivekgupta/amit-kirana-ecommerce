import express from "express";

import {
  loginAdmin,
  loginCustomer,
  registerCustomer
} from "../controllers/authController.js";


const router = express.Router();


// Admin Login
router.post(
  "/admin-login",
  loginAdmin
);


// Customer Login
router.post(
  "/customer-login",
  loginCustomer
);

// regiter
router.post(
  "/customer-register",
  registerCustomer
);


export default router;