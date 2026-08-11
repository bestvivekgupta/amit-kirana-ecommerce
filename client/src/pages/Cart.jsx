import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold">Your Cart is Empty</h2>
        <p className="text-gray-500 mt-3">
          Add products to continue shopping.
        </p>
      </section>
    );
  }
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">

      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-5">

          {cartItems.map((item) => (
            <div
              key={item.product._id || item.product}
              className="bg-white rounded-2xl p-5 border flex gap-5"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-28 h-28 object-contain"
              />

              <div className="flex-1">

                <h2 className="font-semibold text-lg">
                  {item.name}
                </h2>

                <p className="text-gray-500">
                  {item.weight}
                </p>

                <p className="text-xl font-bold mt-3">
                  ₹{item.price}
                </p>

                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => decreaseQty(item.product._id || item.product)}
                    className="w-9 h-9 border rounded-lg flex items-center justify-center"
                  >
                    <FiMinus />
                  </button>

                  <span className="font-semibold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQty(item.product._id || item.product)}
                    className="w-9 h-9 border rounded-lg flex items-center justify-center"
                  >
                    <FiPlus />
                  </button>

                </div>

              </div>

              <button
                onClick={() => removeFromCart(item.product._id || item.product)}
                className="text-red-500"
              >
                <FiTrash2 size={20} />
              </button>

            </div>
          ))}

        </div>

        {/* Order Summary */}
        <div>

          <div className="bg-white rounded-2xl border p-6 sticky top-24">

            <h2 className="text-xl font-bold">
              Order Summary
            </h2>

            <div className="flex justify-between mt-6">
              <span>Total</span>
              <span className="font-bold">
                ₹{total}
              </span>
            </div>

            <button
              onClick={() => {

                const token = localStorage.getItem("token");


                if (!token) {

                  navigate("/login");

                  return;

                }


                navigate("/checkout");

              }}
              className="w-full bg-green-600 text-white py-3 rounded-xl"
            >
              Proceed to Checkout
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Cart;