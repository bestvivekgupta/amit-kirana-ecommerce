

import { createContext, useContext, useState, useEffect } from "react";
import API from "../services/api";


const CartContext = createContext();



export const CartProvider = ({ children }) => {


  const [cartItems, setCartItems] = useState([]);




  // ==========================
  // Get Cart
  // ==========================

  const fetchCart = async () => {

    try {

      const token = localStorage.getItem("token");


      if (!token) {


        const guestCart = JSON.parse(
          localStorage.getItem("guestCart")
        ) || [];


        setCartItems(guestCart);


        return;

      }

      const res = await API.get("/cart");


      setCartItems(
        res.data.data.items || []
      );


    } catch (error) {

      console.log(
        "Cart fetch error",
        error
      );

    }

  };




  useEffect(() => {

    fetchCart();

  }, []);






  // ==========================
  // Add To Cart
  // ==========================

  const addToCart = async(product)=>{


    const token = localStorage.getItem("token");



    const cartProduct = {

        product: product.id,

        name: product.name,

        image: product.image || product.images?.[0],

        quantity: 1,

        price: product.price

    };



    // =========================
    // Guest User
    // =========================

    if(!token){


        let guestCart = JSON.parse(

            localStorage.getItem("guestCart")

        ) || [];



        const existing = guestCart.find(

            item => item.product === product.id

        );



        if(existing){


            existing.quantity += 1;


        }
        else{


            guestCart.push(cartProduct);


        }



        localStorage.setItem(

            "guestCart",

            JSON.stringify(guestCart)

        );



        setCartItems(guestCart);



        return;


    }





    // =========================
    // Logged User
    // =========================


    try{


        const res = await API.post(

            "/cart",

            cartProduct

        );



        setCartItems(

            res.data.data.items

        );



    }catch(error){


        console.log(

            "Add cart error",

            error

        );


    }


};





  // ==========================
  // Remove Cart
  // ==========================

  const removeFromCart = async (id) => {

    try {


      const res = await API.delete(
        `/cart/${id}`
      );


      setCartItems(
        res.data.data.items
      );


    } catch (error) {

      console.log(
        "Remove error",
        error
      );

    }

  };







  // ==========================
  // Increase Quantity
  // ==========================

  const increaseQty = async (id) => {


    try {


      const item = cartItems.find(

        item =>

          item.product._id
            ?
            item.product._id === id

            :

            item.product === id

      );



      if (!item) return;



      const newQuantity =
        item.quantity + 1;



      const res = await API.put(

        `/cart/${id}`,

        {
          quantity: newQuantity
        }

      );



      setCartItems(

        res.data.data.items

      );



    } catch (error) {


      console.log(
        "Increase error",
        error
      );


    }


  };







  // ==========================
  // Decrease Quantity
  // ==========================

  const decreaseQty = async (id) => {


    try {


      const item = cartItems.find(

        item =>

          item.product._id

            ?

            item.product._id === id

            :

            item.product === id

      );



      if (!item) return;



      const newQuantity =
        item.quantity - 1;




      if (newQuantity <= 0) {


        await removeFromCart(id);

        return;


      }




      const res = await API.put(

        `/cart/${id}`,

        {
          quantity: newQuantity
        }

      );



      setCartItems(

        res.data.data.items

      );



    } catch (error) {


      console.log(
        "Decrease error",
        error
      );


    }


  };


  const clearCart = () => {

    setCartItems([]);

    localStorage.removeItem("cart");

  };





  return (

    <CartContext.Provider

      value={{

        cartItems,

        addToCart,

        removeFromCart,

        increaseQty,

        decreaseQty,
        clearCart,

      }}

    >

      {children}

    </CartContext.Provider>

  );

};




export const useCart = () =>

  useContext(CartContext);