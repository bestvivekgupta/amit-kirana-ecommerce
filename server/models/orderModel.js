import mongoose from "mongoose";


const orderSchema = new mongoose.Schema(
  {

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    customer: {
      name: {
        type: String,
        required: true
      },

      mobile: {
        type: String,
        required: true
      },

      address: {
        type: String,
        required: true
      },

      city: String,

      state: String,

      pincode: String
    },


    products: [

      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true
        },

        name: String,

        image: String,

        quantity: {
          type: Number,
          required: true
        },

        price: {
          type: Number,
          required: true
        }

      }

    ],


    totalAmount: {
      type: Number,
      required: true
    },


    paymentMethod: {
      type: String,
      default: "COD"
    },


    status: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "Shipped",
        "Delivered",
        "Cancelled"
      ],
      default: "Pending"
    }

  },
  {
    timestamps: true
  }
);


const Order = mongoose.model(
  "Order",
  orderSchema
);


export default Order;