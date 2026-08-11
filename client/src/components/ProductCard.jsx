import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductCard = ({
    id,
    image,
    name,
    weight,
    price,
    mrp,
    discount,
}) => {


    const {
        cartItems,
        addToCart,
        increaseQty,
        decreaseQty,
    } = useCart();

   const cartItem = cartItems.find(
    (item) => {

        const productId = item.product?._id || item.product;

        return productId === id;

    }
);
    const quantity = cartItem ? cartItem.quantity : 0;
    return (
        <Link
            to={`/product/${id}`}
            className="block bg-white rounded-2xl border border-gray-200 p-2 hover:shadow-lg transition-all duration-300"
        >

            {/* Discount Badge */}
            {discount > 0 && (
                <div className="inline-block bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded-md">
                    {discount}% OFF
                </div>
            )}

            {/* Product Image */}
            <div className="flex justify-center  ">
                <img
                    src={image}
                    alt={name}
                    className=" h-28 sm:h-36 md:h-40 object-cover"
                />
            </div>

            {/* Product Name */}
            <h3 className="font-semibold text-gray-800 text-sm h-10 px-2 py-1 overflow-hidden line-clamp-2">
                {name}
            </h3>

            {/* Weight */}
            <p className="text-gray-500 text-sm px-2  mt-1">
                {weight}
            </p>

            {/* Price */}
            <div className="flex items-center gap-2  px-2 mt-1">
                <span className="text-lg font-bold">
                    ₹{price}
                </span>

                {mrp > price && (
                    <span className="text-sm text-gray-400 line-through">
                        ₹{mrp}
                    </span>
                )}
            </div>

            {/* Add Button */}
            <div className="mt-2">

                {quantity === 0 ? (

                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart({
                                id,
                                image,
                                name,
                                weight,
                                price,
                                mrp,
                                discount,
                            });
                        }}
                        className="w-full border-2 border-green-600 text-green-600 rounded-lg py-2 font-semibold hover:bg-green-600 hover:text-white transition"
                    >
                        ADD
                    </button>

                ) : (

                    <div className="flex items-center justify-between border-2 border-green-600 rounded-lg overflow-hidden">

                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                decreaseQty(
                                    cartItem.product._id || cartItem.product
                                );
                            }}
                            className="px-4 py-2"
                        >
                            <FiMinus />
                        </button>

                        <span className="font-semibold">
                            {quantity}
                        </span>

                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                increaseQty(
                                    cartItem.product._id || cartItem.product
                                );
                            }}
                            className="px-4 py-2"
                        >
                            <FiPlus />
                        </button>

                    </div>

                )}

            </div>
        </Link>
    );
};

export default ProductCard;