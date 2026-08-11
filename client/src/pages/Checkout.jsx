import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
    const { cartItems, clearCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("COD");

    const [formData, setFormData] = useState({
        name: "",
        mobile: "",
        address: "",
        city: "",
        state: "",
        pincode: ""
    });

    useEffect(() => {


        const fetchProfile = async () => {


            try {


                const res = await API.get(
                    "/users/profile"
                );


                const user = res.data.user;


                setFormData({

                    name: user.name || "",

                    mobile: user.mobile || "",

                    address: user.address || "",

                    city: user.city || "",

                    state: user.state || "",

                    pincode: user.pincode || ""

                });


            } catch (error) {


                console.log(
                    "Profile fetch error",
                    error
                );


            }


        };


        fetchProfile();


    }, []);

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );


    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    const handleOrder = async () => {

        if (loading) return;

        setLoading(true);

        if (
            !formData.name ||
            !formData.mobile ||
            !formData.address ||
            !formData.city ||
            !formData.state ||
            !formData.pincode
        ) {

            alert("Please fill all delivery details");

            return;

        }
        try {


            const orderData = {



                customer: formData,

                products: cartItems.map(item => ({

                    product: item.product?._id || item.product,

                    name: item.name,

                    image: item.image,

                    quantity: item.quantity,

                    price: item.price

                })),
                totalAmount: total,


                paymentMethod: paymentMethod

            };

            console.log("CART DATA", cartItems);
            console.log("ORDER DATA", orderData);



            const res = await API.post(
                "/orders",
                orderData
            );


            console.log(res.data);


            // clear cart
            clearCart();

            setTimeout(() => {

                navigate("/order-success", {
                    state: {
                        orderId: res.data.data._id
                    }
                });

            }, 300);


        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Order Failed"
            );

        }
        finally {

            setLoading(false);

        }

    };


    return (

        <>
             

            <section className="max-w-7xl mx-auto px-4 py-8">


                <h1 className="text-3xl font-bold mb-8">
                    Checkout
                </h1>



                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">



                    {/* Delivery */}

                    <div className="bg-white border rounded-2xl p-6 shadow-sm">


                        <h2 className="text-xl font-bold mb-5">
                            Delivery Address
                        </h2>


                        <div className="space-y-4">


                            <input
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full border rounded-xl px-4 py-3"
                            />



                            <input
                                name="mobile"
                                placeholder="Mobile Number"
                                value={formData.mobile}
                                onChange={handleChange}
                                className="w-full border rounded-xl px-4 py-3"
                            />



                            <textarea
                                name="address"
                                placeholder="Full Address"
                                value={formData.address}
                                onChange={handleChange}
                                rows="3"
                                className="w-full border rounded-xl px-4 py-3"
                            />



                            <div className="grid grid-cols-2 gap-3">


                                <input
                                    name="city"
                                    placeholder="City"
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="border rounded-xl px-4 py-3"
                                />



                                <input
                                    name="state"
                                    placeholder="State"
                                    value={formData.state}
                                    onChange={handleChange}
                                    className="border rounded-xl px-4 py-3"
                                />


                            </div>



                            <input
                                name="pincode"
                                placeholder="Pincode"
                                value={formData.pincode}
                                onChange={handleChange}
                                className="w-full border rounded-xl px-4 py-3"
                            />


                        </div>


                    </div>





                    {/* Payment */}


                    <div className="bg-white border rounded-2xl p-6 shadow-sm">


                        <h2 className="text-xl font-bold mb-5">
                            Payment
                        </h2>



                        <label className="flex items-center gap-3 p-3 border rounded-xl mb-3 cursor-pointer">


                            <input
                                type="radio"
                                name="payment"
                                value="COD"
                                checked={paymentMethod === "COD"}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            />


                            Cash on Delivery


                        </label>




                        {/* <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer">


                            <input
                                type="radio"
                                name="payment"
                                value="ONLINE"
                                checked={paymentMethod === "ONLINE"}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            />


                            Online Payment


                        </label>
 */}

                    </div>





                    {/* Summary */}


                    <div className="bg-white border rounded-2xl p-6 shadow-sm h-fit lg:sticky lg:top-24">


                        <h2 className="text-xl font-bold">
                            Order Summary
                        </h2>



                        <div className="mt-5 space-y-4">


                            {
                                cartItems.map((item) => (


                                    <div
                                        key={item.product._id}
                                        className="flex justify-between text-sm"
                                    >


                                        <span>
                                            {item.name} × {item.quantity}
                                        </span>


                                        <span>
                                            ₹{item.price * item.quantity}
                                        </span>


                                    </div>


                                ))
                            }


                        </div>




                        <div className="border-t mt-5 pt-5 flex justify-between">


                            <span className="font-semibold">
                                Total
                            </span>


                            <span className="font-bold text-lg">
                                ₹{total}
                            </span>


                        </div>




                        <button
                            onClick={handleOrder}
                            disabled={loading}
                            className="w-full mt-6 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700"
                        >

                            {
                                loading
                                    ?
                                    "Placing Order..."
                                    :
                                    "Place Order"
                            }

                        </button>


                    </div>



                </div>


            </section>

           
        </>

    );

};


export default Checkout;