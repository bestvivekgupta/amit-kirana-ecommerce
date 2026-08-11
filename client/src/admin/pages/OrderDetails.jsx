import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../services/api";


const OrderDetails = () => {


    const { id } = useParams();

    const [order, setOrder] = useState(null);

    const [status, setStatus] = useState("");



    const fetchOrder = async () => {

        try {

            const res = await API.get(`/orders/${id}`);

            setOrder(res.data.data);

            setStatus(res.data.data.status);


        } catch (error) {

            console.log(error);

        }

    };



    useEffect(() => {

        fetchOrder();

    }, []);



    const updateStatus = async () => {

        try {

            await API.put(
                `/orders/${id}`,
                {
                    status
                }
            );


            alert("Status Updated");

            fetchOrder();


        } catch (error) {

            console.log(error);

        }

    };



    if (!order) {

        return (
            <p>
                Loading...
            </p>
        );

    }



    return (

        <div>

            <h1 className="text-3xl font-bold mb-8">
                Order Details
            </h1>


            <div className="bg-white rounded-2xl shadow p-6">


                <h2 className="text-xl font-bold mb-4">
                    Customer Details
                </h2>


                <p>
                    Name: {order.customer.name}
                </p>

                <p>
                    Mobile: {order.customer.mobile}
                </p>

                <p>
                    Address: {order.customer.address}
                </p>



                <h2 className="text-xl font-bold mt-8 mb-4">
                    Products
                </h2>



                {
                    order.products.map((item, index) => (

                        <div
                            key={index}
                            className="flex items-center gap-5 border rounded-xl p-4 mb-4"
                        >


                            <img
                                src={item.image || "/no-image.png"}
                                alt={item.name}
                                className="w-24 h-24 object-cover rounded-lg border"
                            />


                            <div>

                                <p className="font-bold text-lg">
                                    {item.name}
                                </p>


                                <p>
                                    Quantity: {item.quantity}
                                </p>


                                <p>
                                    Price: ₹{item.price}
                                </p>


                            </div>


                        </div>

                    ))
                }


                <div className="mt-5">

                    <p className="font-semibold">
                        Order Status:
                    </p>

                    <span
                        className={`
inline-block mt-2 px-4 py-2 rounded-full text-white font-semibold

${order.status === "Pending"
                                ?
                                "bg-yellow-500"
                                :
                                order.status === "Confirmed"
                                    ?
                                    "bg-blue-500"
                                    :
                                    order.status === "Shipped"
                                        ?
                                        "bg-purple-500"
                                        :
                                        order.status === "Delivered"
                                            ?
                                            "bg-green-600"
                                            :
                                            "bg-red-500"
                            }

`}
                    >

                        {order.status}

                    </span>

                </div>


                <h2 className="text-xl font-bold mt-6">
                    Total Amount: ₹{order.totalAmount}
                </h2>
                <div className="mt-4">

                    <p className="font-semibold">
                        Payment Method:
                        <span className="font-normal">
                            {order.paymentMethod}
                        </span>
                    </p>


                    <p className="font-semibold mt-2">
                        Order Date:
                        <span className="font-normal">
                            {new Date(order.createdAt).toLocaleDateString()}
                        </span>
                    </p>

                </div>



                <div className="mt-6">

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="border rounded-xl p-3"
                    >

                        <option value="Pending">
                            Pending
                        </option>

                        <option value="Confirmed">
                            Confirmed
                        </option>

                        <option value="Shipped">
                            Shipped
                        </option>

                        <option value="Delivered">
                            Delivered
                        </option>

                        <option value="Cancelled">
                            Cancelled
                        </option>


                    </select>



                    <button
                        onClick={updateStatus}
                        className="ml-4 bg-green-600 text-white px-5 py-3 rounded-xl"
                    >
                        Update Status
                    </button>


                </div>


            </div>


        </div>

    );

};


export default OrderDetails;