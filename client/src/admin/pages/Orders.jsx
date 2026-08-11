import { useEffect, useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";


const Orders = () => {


    const [orders, setOrders] = useState([]);

    const navigate = useNavigate();

    const fetchOrders = async () => {

        try {

            const res = await API.get("/orders");

            setOrders(res.data.data);


        } catch (error) {

            console.log(error);

        }

    };



    useEffect(() => {

        fetchOrders();

    }, []);

    const getStatusColor = (status) => {

        switch (status) {

            case "Pending":
                return "bg-yellow-100 text-yellow-700";

            case "Confirmed":
                return "bg-blue-100 text-blue-700";

            case "Shipped":
                return "bg-purple-100 text-purple-700";

            case "Delivered":
                return "bg-green-100 text-green-700";

            case "Cancelled":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-700";

        }

    };


    return (

        <div>


            <h1 className="text-xl md:text-3xl font-bold mb-4 md:mb-8">
                Orders
            </h1>


            <div className="bg-white rounded-2xl shadow overflow-x-auto">


                <table className="w-full">


                    <thead className="bg-gray-100">

                        <tr>

                            <th className="p-2 md:p-4 text-left text-sm md:text-base">
                                Order ID
                            </th>

                            <th className="p-2 md:p-4 text-left text-sm md:text-base">
                                Customer
                            </th>

                            <th className="p-2 md:p-4 text-left text-sm md:text-base">
                                Amount
                            </th>

                            <th className="p-2 md:p-4 text-left text-sm md:text-base">
                                Status
                            </th>
                            <th className="p-2 md:p-4 text-left text-sm md:text-base">
                                Action
                            </th>

                        </tr>

                    </thead>



                    <tbody>


                        {
                            orders.map((order) => (


                                <tr
                                    key={order._id}
                                    onClick={() => navigate(`/admin/orders/${order._id}`)}
                                    className="border-t cursor-pointer hover:bg-gray-50"
                                >


                                    <td className="p-2 md:p-4 text-sm md:text-base">
                                        {order._id.slice(-6)}
                                    </td>



                                    <td className="p-2 md:p-4 text-sm md:text-base">

                                        <p className="font-semibold text-sm md:text-base">
                                            {order.customer.name}
                                        </p>

                                        <p className="text-xs md:text-sm text-gray-500">
                                            {order.customer.mobile}
                                        </p>

                                    </td>



                                    <td className="p-2 md:p-4 text-sm md:text-base">
                                        ₹{order.totalAmount}
                                    </td>



                                    <td className="p-2 md:p-4 text-sm md:text-base">

                                        <span
                                            className={`px-2 py-1 text-xs md:text-sm rounded-full ${getStatusColor(order.status)}`}
                                        >
                                            {order.status}
                                        </span>

                                    </td>

                                    <td className="p-2 md:p-4 text-sm md:text-base">

                                        <button

                                            onClick={(e) => {

                                                e.stopPropagation();

                                                window.open(
                                                    `http://localhost:5000/api/orders/${order._id}/invoice`,
                                                    "_blank"
                                                );

                                            }}

                                            className="bg-green-600 text-white px-2 py-1 text-xs md:text-sm rounded-full"

                                        >

                                             Bill

                                        </button>

                                    </td>


                                </tr>


                            ))
                        }


                    </tbody>


                </table>


            </div>


        </div>

    );

};


export default Orders;