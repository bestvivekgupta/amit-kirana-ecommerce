import Order from "../models/orderModel.js";
import Cart from "../models/cartModel.js";
import generateInvoice from "../utils/generateInvoice.js";


// ==========================
// Create Order
// ==========================

export const createOrder = async (req, res) => {

  try {

    console.log("ORDER BODY", req.body);

    console.log("USER", req.user);

    const {
      customer,
      products,
      totalAmount,
      paymentMethod
    } = req.body;



    const order = await Order.create({

      user: req.user.id,

      customer,

      products,

      totalAmount,

      paymentMethod

    });

    // Clear Cart After Order

    await Cart.findOneAndUpdate(
      {
        user: req.user.id
      },
      {
        items: []
      }
    );



    res.status(201).json({

      success: true,

      message: "Order placed successfully",

      data: order

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }

};





// ==========================
// Get All Orders (Admin)
// ==========================

export const getOrders = async (req, res) => {

  try {


    const orders = await Order.find()

      .populate("products.product")

      .sort({

        createdAt: -1

      });



    res.status(200).json({

      success: true,

      data: orders

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }

};






// ==========================
// Get Single Order
// ==========================

export const getOrderById = async (req, res) => {

  try {


    const order = await Order.findById(req.params.id)

      .populate("products.product");



    if (!order) {


      return res.status(404).json({

        success: false,

        message: "Order not found"

      });


    }



    res.status(200).json({

      success: true,

      data: order

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }

};







// ==========================
// Update Order Status
// ==========================

export const updateOrderStatus = async (req, res) => {

  try {


    const order = await Order.findByIdAndUpdate(

      req.params.id,

      {

        status: req.body.status

      },

      {

        new: true

      }

    );



    res.status(200).json({

      success: true,

      data: order

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }

};







// ==========================
// Get My Orders (Customer)
// ==========================

export const getMyOrders = async (req, res) => {

  try {


    const orders = await Order.find({

      user: req.user.id

    })

      .populate("products.product")

      .sort({

        createdAt: -1

      });



    res.status(200).json({

      success: true,

      data: orders

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }

};

// ===============================
// Generate Invoice PDF
// ===============================

export const generateOrderInvoice = async (req, res) => {

  try {


    const order = await Order.findById(
      req.params.id
    )
      .populate("products.product");



    if (!order) {

      return res.status(404).json({

        success: false,

        message: "Order not found"

      });

    }



    const pdf = await generateInvoice(order);



    res.set({

      "Content-Type": "application/pdf",

      "Content-Disposition": `attachment; filename=invoice-${order._id}.pdf`

    });


    res.end(pdf);



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }


};

// ===============================
// Cancel Order By Customer
// ===============================

export const cancelOrder = async (req, res) => {

  try {


    const order = await Order.findById(req.params.id);



    if (!order) {

      return res.status(404).json({

        success: false,
        message: "Order not found"

      });

    }



    // Check Order Owner

    if (order.user.toString() !== req.user._id.toString()) {

      return res.status(403).json({

        success: false,
        message: "Not allowed"

      });

    }




    // Only Pending Order Can Cancel

    if (order.status !== "Pending") {

      return res.status(400).json({

        success: false,
        message: "Order cannot be cancelled now"

      });

    }




    // 10 Minute Check

    const timePassed =
      (Date.now() - order.createdAt) / (1000 * 60);



    if (timePassed > 10) {

      return res.status(400).json({

        success: false,
        message: "Cancel time expired"

      });

    }




    order.status = "Cancelled";


    await order.save();



    res.status(200).json({

      success: true,

      message: "Order cancelled successfully",

      data: order

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }

};