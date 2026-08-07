import { useEffect, useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import { useParams } from "react-router-dom";

import products from "../data/products";
import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();

  // Find Product
 const product = getProductById(id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold">
          Product Not Found
        </h2>
      </div>
    );
  }

  // Cart Context
  const {
    cartItems,
    addToCart,
    increaseQty,
    decreaseQty,
  } = useCart();

  // Current Product in Cart
  const cartItem = cartItems.find(
    (item) => item.id === product.id
  );

  const quantity = cartItem ? cartItem.quantity : 0;

  // Images
  const images = product.images;

  const [selectedImage, setSelectedImage] = useState(images[0]);

  // Product change hone par image reset
  useEffect(() => {
    setSelectedImage(images[0]);
  }, [product.id]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* LEFT */}
        <div className="flex gap-4">

          {/* Thumbnail */}
          <div className="flex flex-col gap-3">
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(img)}
                className={`border rounded-xl p-2 ${
                  selectedImage === img
                    ? "border-green-600"
                    : "border-gray-200"
                }`}
              >
                <img
                  src={img}
                  alt={product.name}
                  className="w-16 h-16 object-contain"
                />
              </button>
            ))}
          </div>

          {/* Main Image */}
          <div className="flex-1 bg-white border rounded-2xl p-6">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-80 md:h-96 object-contain"
            />
          </div>

        </div>

        {/* RIGHT */}
        <div>

          {/* Discount */}
          {product.discount > 0 && (
            <span className="inline-block bg-green-600 text-white text-xs px-3 py-1 rounded-md">
              {product.discount}% OFF
            </span>
          )}

          {/* Brand */}
          <p className="mt-4 text-gray-500">
            Brand :
            <span className="font-semibold text-black ml-2">
              {product.brand}
            </span>
          </p>

          {/* Product Name */}
          <h1 className="text-3xl font-bold mt-2">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-4">
            <span className="bg-green-600 text-white text-sm px-2 py-1 rounded">
              ★ {product.rating}
            </span>

            <span className="text-gray-500 text-sm">
              ({product.reviews} Ratings)
            </span>
          </div>

          {/* Weight */}
          <p className="mt-4 text-gray-600">
            Weight : {product.weight}
          </p>

          {/* Price */}
          <div className="flex items-center gap-3 mt-5">
            <span className="text-3xl font-bold">
              ₹{product.price}
            </span>

            {product.mrp > product.price && (
              <span className="text-gray-400 line-through">
                ₹{product.mrp}
              </span>
            )}
          </div>

          {/* Stock */}
          <p className="mt-4 font-semibold text-green-600">
            {product.stock ? "In Stock" : "Out of Stock"}
          </p>

          {/* Cart Button */}
          <div className="mt-8">

            {quantity === 0 ? (

              <button
                onClick={() => addToCart(product)}
                className="bg-green-600 hover:bg-green-700 text-white px-10 py-3 rounded-xl font-semibold transition"
              >
                Add to Cart
              </button>

            ) : (

              <div className="inline-flex items-center border-2 border-green-600 rounded-xl overflow-hidden">

                <button
                  onClick={() => decreaseQty(product.id)}
                  className="px-5 py-3 hover:bg-green-50"
                >
                  <FiMinus />
                </button>

                <span className="px-6 font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() => increaseQty(product.id)}
                  className="px-5 py-3 hover:bg-green-50"
                >
                  <FiPlus />
                </button>

              </div>

            )}

          </div>

          {/* Tabs */}
          <div className="mt-12">

            <div className="flex gap-6 border-b">

              <button className="pb-3 border-b-2 border-green-600 font-semibold text-green-600">
                Description
              </button>

              <button className="pb-3 text-gray-500 hover:text-black">
                Product Details
              </button>

              <button className="pb-3 text-gray-500 hover:text-black">
                Storage
              </button>

            </div>

            <div className="mt-6 text-gray-600 leading-7">
              {product.description}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ProductDetails;