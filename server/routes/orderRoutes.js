import express from "express";

import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getMyOrders,
  generateOrderInvoice,
  cancelOrder
} from "../controllers/orderController.js";

import protect from "../middleware/authMiddleware.js";


const router = express.Router();



// Create Order (Customer)
router.post(
  "/",
  protect,
  createOrder
);



// Customer My Orders
router.get(
  "/my-orders",
  protect,
  getMyOrders
);



// Get All Orders (Admin)
router.get(
  "/",
  getOrders
);



// Get Single Order
router.get(
  "/:id",
  getOrderById
);



// Update Order Status
router.put(
  "/:id",
  updateOrderStatus
);

router.get(
  "/:id/invoice",
  generateOrderInvoice
);

router.put(
  "/:id/cancel",
  protect,
  cancelOrder
);



export default router;