import Cart from "../models/cartModel.js";



// ==========================
// Get User Cart
// ==========================

export const getCart = async (req, res) => {

  try {


    const cart = await Cart.findOne({
      user: req.user.id
    })
      .populate("items.product");



    if (!cart) {

      return res.status(200).json({

        success: true,

        data: {
          items: []
        }

      });

    }



    res.status(200).json({

      success: true,

      data: cart

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }

};






// ==========================
// Add To Cart
// ==========================

export const addToCart = async (req, res) => {


  try {


    const {
      product,
      name,
      image,
      quantity,
      price
    } = req.body;



    let cart = await Cart.findOne({

      user: req.user.id

    });




    if (!cart) {


      cart = await Cart.create({

        user: req.user.id,

        items: [

          {
            product,
            name,
            image,
            quantity,
            price
          }

        ]

      });


    }

    else {


      const existingItem = cart.items.find(

        item => item.product.toString() === product

      );



      if (existingItem) {


        existingItem.quantity += quantity || 1;


      }

      else {


        cart.items.push({

          product,
          name,
          image,
          quantity,
          price

        });


      }


      await cart.save();


    }




    res.status(200).json({

      success: true,

      message: "Added to cart",

      data: cart

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }

};


// ==========================
// Update Cart Quantity
// ==========================

export const updateCartQuantity = async (req, res) => {

  try {


    const { quantity } = req.body;


    const cart = await Cart.findOne({

      user: req.user.id

    });



    if (!cart) {

      return res.status(404).json({

        success: false,

        message: "Cart not found"

      });

    }




    const item = cart.items.find(

      item =>

        item.product.toString() === req.params.productId

    );



    if (!item) {

      return res.status(404).json({

        success: false,

        message: "Product not found"

      });

    }




    item.quantity = quantity;



    await cart.save();



    res.status(200).json({

      success: true,

      message: "Quantity updated",

      data: cart

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }

};



// ==========================
// Remove Cart Item
// ==========================

export const removeFromCart = async (req, res) => {


  try {


    const cart = await Cart.findOne({

      user: req.user.id

    });



    if (!cart) {

      return res.status(404).json({

        success: false,

        message: "Cart not found"

      });

    }




    cart.items = cart.items.filter(

      item => item.product.toString() !== req.params.productId

    );



    await cart.save();



    res.status(200).json({

      success: true,

      message: "Item removed",

      data: cart

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }

};

// ==========================
// Clear Entire Cart
// ==========================

export const clearCart = async (req, res) => {

  try {

    const cart = await Cart.findOne({

      user: req.user.id

    });


    if (!cart) {

      return res.status(200).json({

        success:true,

        message:"Cart already empty"

      });

    }



    cart.items = [];


    await cart.save();



    res.status(200).json({

      success:true,

      message:"Cart cleared",

      data:cart

    });



  } catch(error) {


    res.status(500).json({

      success:false,

      message:error.message

    });


  }

};