import { useEffect, useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import { useParams } from "react-router-dom";

import API from "../services/api";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");

  const {
    cartItems,
    addToCart,
    increaseQty,
    decreaseQty,
  } = useCart();

  const fetchProduct = async () => {
    try {
      const res = await API.get(`/products/${id}`);

      setProduct(res.data.data);

      if (res.data.data.images?.length > 0) {
        setSelectedImage(res.data.data.images[0]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold">
          Loading...
        </h2>
      </div>
    );
  }

  const cartItem = cartItems.find(
    (item) => item.id === product._id
  );

  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">

      <div className="grid lg:grid-cols-2 gap-10">

        {/* Images */}

        <div className="flex gap-4">

          <div className="flex flex-col gap-3">

            {product.images?.map((img, index) => (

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

          <div className="flex-1 bg-white border rounded-2xl p-6">

            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-96 object-contain"
            />

          </div>

        </div>

        {/* Details */}

        <div>

          {product.discount > 0 && (

            <span className="bg-green-600 text-white px-3 py-1 rounded text-sm">
              {product.discount}% OFF
            </span>

          )}

          <p className="mt-4 text-gray-500">
            Brand :
            <span className="font-semibold ml-2">
              {product.brand}
            </span>
          </p>

          <h1 className="text-3xl font-bold mt-2">
            {product.name}
          </h1>

          <p className="mt-4">
            Weight :
            {" "}
            {product.weight}
            {" "}
            {product.unit}
          </p>

          <div className="flex items-center gap-3 mt-5">

            <span className="text-3xl font-bold">
              ₹{product.price}
            </span>

            {product.mrp > product.price && (

              <span className="line-through text-gray-400">
                ₹{product.mrp}
              </span>

            )}

          </div>

          <p className="mt-4 text-green-600 font-semibold">
            {product.stock > 0
              ? "In Stock"
              : "Out Of Stock"}
          </p>

          <div className="mt-8">

            {quantity === 0 ? (

              <button
                onClick={() =>
                  addToCart({
                    id: product._id,
                    image: product.images?.[0],
                    name: product.name,
                    weight: `${product.weight} ${product.unit}`,
                    price: product.price,
                    mrp: product.mrp,
                    discount: product.discount,
                  })
                }
                className="bg-green-600 hover:bg-green-700 text-white px-10 py-3 rounded-xl"
              >
                Add To Cart
              </button>

            ) : (

              <div className="inline-flex border-2 border-green-600 rounded-xl overflow-hidden">

                <button
                  onClick={() => decreaseQty(product._id)}
                  className="px-5 py-3"
                >
                  <FiMinus />
                </button>

                <span className="px-6 flex items-center">
                  {quantity}
                </span>

                <button
                  onClick={() => increaseQty(product._id)}
                  className="px-5 py-3"
                >
                  <FiPlus />
                </button>

              </div>

            )}

          </div>

          <div className="mt-10">

            <h2 className="text-xl font-semibold mb-3">
              Description
            </h2>

            <p className="text-gray-600 leading-7">
              {product.description}
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ProductDetails;