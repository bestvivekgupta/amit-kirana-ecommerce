import { useEffect, useState } from "react";
import API from "../services/api";
import OrderStatus from "../components/OrderStatus";


const MyOrders = () => {


    const [orders, setOrders] = useState([]);
    const [timeLeft, setTimeLeft] = useState({});



    useEffect(() => {

        fetchOrders();

    }, []);




    const fetchOrders = async () => {


        try {


            const res = await API.get(
                "/orders/my-orders"
            );


            console.log(
                "MY ORDERS",
                res.data
            );


            setOrders(
                res.data.data || []
            );



        } catch (error) {


            console.log(
                "Orders Fetch Error",
                error
            );


        }


    };

    useEffect(() => {

        const interval = setInterval(() => {

            const updatedTime = {};

            orders.forEach((order) => {

                if (order.status === "Pending") {

                    const totalTime = 10 * 60 * 1000;

                    const passedTime =
                        Date.now() - new Date(order.createdAt).getTime();

                    const remaining = totalTime - passedTime;


                    if (remaining > 0) {

                        const minutes = Math.floor(
                            remaining / 60000
                        );

                        const seconds = Math.floor(
                            (remaining % 60000) / 1000
                        );


                        updatedTime[order._id] =
                            `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

                    }

                }

            });


            setTimeLeft(updatedTime);


        }, 1000);


        return () => clearInterval(interval);


    }, [orders]);




    return (


        <section className="max-w-7xl mx-auto px-4 py-8 pb-24">


            <h1 className="text-3xl font-bold mb-6">
                My Orders
            </h1>





            {
                orders.length === 0 ?


                    (

                        <div className="bg-white border rounded-2xl p-10 text-center">

                            No Orders Found

                        </div>

                    )


                    :


                    (


                        <div className="space-y-5">



                            {
                                orders.map((order) => (


                                    <div

                                        key={order._id}

                                        className="bg-white border rounded-2xl p-5 shadow-sm"

                                    >



                                        <div className="flex justify-between items-center">


                                            <h2 className="font-bold">

                                                Order #{order._id.slice(-6)}

                                            </h2>



                                            <span className="text-green-600 font-semibold">

                                                <OrderStatus status={order.status} />

                                            </span>



                                        </div>





                                        <p className="text-gray-500 mt-2">

                                            {
                                                new Date(
                                                    order.createdAt
                                                ).toLocaleDateString()
                                            }

                                        </p>







                                        <div className="mt-5 space-y-4">



                                            {
                                                order.products.map((item) => (



                                                    <div

                                                        key={item._id}

                                                        className="flex gap-4 items-center border-t pt-4"

                                                    >



                                                        <img

                                                            src={item.image}

                                                            alt={item.name}

                                                            className="w-20 h-20 object-contain rounded-xl border"

                                                        />




                                                        <div>


                                                            <h3 className="font-semibold">

                                                                {item.name}

                                                            </h3>



                                                            <p className="text-gray-600">

                                                                Qty: {item.quantity}

                                                            </p>



                                                            <p className="text-gray-600">

                                                                ₹{item.price * item.quantity}

                                                            </p>


                                                        </div>



                                                    </div>



                                                ))
                                            }



                                        </div>







                                        <div className="border-t mt-5 pt-5 flex justify-between">


                                            <span className="font-semibold">

                                                Total

                                            </span>



                                            <span className="font-bold text-lg">

                                                ₹{order.totalAmount}

                                            </span>




                                        </div>

                                        {
                                            order.status !== "Cancelled" && (

                                                <div className="mt-4 flex justify-end">

                                                    <button

                                                        onClick={() =>
                                                            window.open(
                                                                `https://amit-kirana-ecommerce.onrender.com/api/orders/${order._id}/invoice`,
                                                                "_blank"
                                                            )
                                                        }

                                                        className="bg-green-600 text-white px-5 py-2 rounded-xl"

                                                    >

                                                        Download Bill

                                                    </button>

                                                </div>

                                            )
                                        }

                                        {
                                            timeLeft[order._id] && (

                                                <p className="text-red-600 font-semibold mt-4">

                                                    ⏳ Cancel available for {timeLeft[order._id]}

                                                </p>

                                            )
                                        }


                                        {
                                            timeLeft[order._id] && (

                                                <button

                                                    onClick={async () => {

                                                        try {

                                                            await API.put(
                                                                `/orders/${order._id}/cancel`
                                                            );

                                                            fetchOrders();

                                                        }
                                                        catch (error) {

                                                            alert(
                                                                error.response?.data?.message ||
                                                                "Cancel Failed"
                                                            );

                                                        }

                                                    }}

                                                    className="bg-red-600 text-white px-5 py-2 rounded-xl mt-3"

                                                >

                                                    Cancel Order

                                                </button>

                                            )
                                        }









                                    </div>



                                ))
                            }



                        </div>


                    )

            }





        </section>


    );

};


export default MyOrders;