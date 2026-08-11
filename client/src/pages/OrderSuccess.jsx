import { useLocation, useNavigate } from "react-router-dom";

const OrderSuccess = () => {

  const location = useLocation();
  const navigate = useNavigate();

  const orderId = location.state?.orderId;


  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow text-center">

        <h1 className="text-3xl font-bold text-green-600 mb-4">
          🎉 Order Placed Successfully
        </h1>


        <p className="text-gray-600 mb-4">
          Thank you for shopping with Amit Kirana
        </p>


        {
          orderId && (

            <p className="font-semibold mb-6">
              Order ID: {orderId}
            </p>

          )
        }


        <button
          onClick={()=>navigate("/")}
          className="bg-green-600 text-white px-6 py-3 rounded-xl"
        >
          Continue Shopping
        </button>


      </div>

    </div>

  );

};

export default OrderSuccess;