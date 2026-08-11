import { useEffect, useState } from "react";
import API from "../services/api";
import { FiUser, FiPackage, FiLogOut } from "react-icons/fi";
import OrderStatus from "../components/OrderStatus";

const CustomerDashboard = () => {


    const [user, setUser] = useState(null);
    const [activeTab, setActiveTab] = useState("profile");

    const [orders, setOrders] = useState([]);
    const [timeLeft, setTimeLeft] = useState({});





    const [profile, setProfile] = useState({

        name: "",
        address: "",
        city: "",
        state: "",
        pincode: ""

    });

    useEffect(() => {

        fetchOrders();

    }, []);

    useEffect(() => {

        const interval = setInterval(() => {


            const updatedTime = {};


            orders.forEach((order) => {


                if (order.status === "Pending") {

                    updatedTime[order._id] =
                        getRemainingTime(order.createdAt);

                }


            });


            setTimeLeft(updatedTime);


        }, 1000);



        return () => clearInterval(interval);


    }, [orders]);




    const fetchOrders = async () => {

        try {

            const res = await API.get(
                "/orders/my-orders"
            );


            setOrders(
                res.data.data || []
            );


        } catch (error) {

            console.log(error);

        }

    };


    const getRemainingTime = (createdAt) => {

        const totalTime = 10 * 60 * 1000; // 10 minutes

        const passedTime =
            Date.now() - new Date(createdAt).getTime();


        const remaining = totalTime - passedTime;


        if (remaining <= 0) {
            return null;
        }


        const minutes = Math.floor(
            remaining / 60000
        );


        const seconds = Math.floor(
            (remaining % 60000) / 1000
        );


        return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

    };




    const canCancelOrder = (createdAt, status) => {

        if (status !== "Pending") {
            return false;
        }


        const timePassed =
            (Date.now() - new Date(createdAt)) / (1000 * 60);


        return timePassed <= 10;

    };

    const updateProfile = async () => {

        try {


            const res = await API.put(
                "/users/profile",
                profile
            );


            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );


            alert("Profile Updated");


        } catch (error) {

            console.log(
                "Profile update error",
                error
            );

        }

    };

    const handleLogout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        window.location.href = "/login";

    };

    useEffect(() => {


        const fetchProfile = async () => {


            try {


                const res = await API.get(
                    "/users/profile"
                );

                console.log("PROFILE DATA", res.data);
                const profileData = res.data.user;


                setUser(profileData);


                setProfile({

                    name: profileData.name || "",

                    address: profileData.address || "",

                    city: profileData.city || "",

                    state: profileData.state || "",

                    pincode: profileData.pincode || ""

                });


            } catch (error) {

                console.log(error);

            }


        };


        fetchProfile();


    }, []);




    return (

        <section className="max-w-7xl mx-auto px-4 py-8">


            <div className="grid md:grid-cols-4 gap-6">


                {/* Sidebar */}

                <div className="bg-white border rounded-2xl p-5">


                    <h2 className="text-xl font-bold mb-5">
                        My Account
                    </h2>



                    <button
                        onClick={() => setActiveTab("profile")}
                        className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-gray-100"
                    >

                        <FiUser />

                        Profile

                    </button>




                    <button
                        onClick={() => setActiveTab("orders")}
                        className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-gray-100"
                    >

                        <FiPackage />

                        My Orders

                    </button>




                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full p-3 rounded-lg text-red-500 hover:bg-gray-100"
                    >

                        <FiLogOut />

                        Logout

                    </button>


                </div>





                {/* Content */}


                <div className="md:col-span-3">


                    {
                        activeTab === "profile" && (

                            <div className="bg-white border rounded-2xl p-6">


                                <h1 className="text-2xl font-bold mb-6">
                                    Account Details
                                </h1>



                                <div className="space-y-4">


                                    <input
                                        value={profile.name}
                                        onChange={(e) => setProfile({
                                            ...profile,
                                            name: e.target.value
                                        })}
                                        className="w-full border rounded-lg px-3 py-2"
                                        placeholder="Name"
                                    />



                                    <input
                                        value={user?.mobile}
                                        disabled
                                        className="w-full border rounded-lg px-3 py-2 bg-gray-100"
                                    />



                                    <input
                                        value={profile.address}
                                        onChange={(e) => setProfile({
                                            ...profile,
                                            address: e.target.value
                                        })}
                                        className="w-full border rounded-lg px-3 py-2"
                                        placeholder="Address"
                                    />



                                    <input
                                        value={profile.city}
                                        onChange={(e) => setProfile({
                                            ...profile,
                                            city: e.target.value
                                        })}
                                        className="w-full border rounded-lg px-3 py-2"
                                        placeholder="City"
                                    />



                                    <input
                                        value={profile.state}
                                        onChange={(e) => setProfile({
                                            ...profile,
                                            state: e.target.value
                                        })}
                                        className="w-full border rounded-lg px-3 py-2"
                                        placeholder="State"
                                    />



                                    <input
                                        value={profile.pincode}
                                        onChange={(e) => setProfile({
                                            ...profile,
                                            pincode: e.target.value
                                        })}
                                        className="w-full border rounded-lg px-3 py-2"
                                        placeholder="Pincode"
                                    />



                                    <button
                                        onClick={updateProfile}
                                        className="bg-green-600 text-white px-6 py-2 rounded-lg"
                                    >
                                        Save Profile
                                    </button>


                                </div>


                            </div>

                        )
                    }






                    {
                        activeTab === "orders" && (

                            <div>


                                <h1 className="text-2xl font-bold mb-6">
                                    My Orders
                                </h1>



                                {
                                    orders.length === 0 ? (

                                        <div className="bg-white border rounded-2xl p-10 text-center">

                                            No Orders Found

                                        </div>


                                    ) : (


                                        <div className="space-y-5">


                                            {
                                                orders.map((order) => (


                                                    <div
                                                        key={order._id}
                                                        className="bg-white border rounded-2xl p-5"
                                                    >


                                                        <div className="flex justify-between">


                                                            <h2 className="font-bold">
                                                                Order #{order._id.slice(-6)}
                                                            </h2>


                                                            <span className="text-green-600 font-semibold">
                                                                <OrderStatus status={order.status} />
                                                            </span>


                                                        </div>



                                                        <p className="text-gray-500 mt-2">
                                                            {new Date(order.createdAt).toLocaleDateString()}
                                                        </p>




                                                        {
                                                            order.products.map((item) => (


                                                                <div
                                                                    key={item._id}
                                                                    className="flex gap-4 mt-4"
                                                                >


                                                                    <img
                                                                        src={item.image}
                                                                        className="w-16 h-16 object-contain"
                                                                    />


                                                                    <div>

                                                                        <p className="font-semibold">
                                                                            {item.name}
                                                                        </p>

                                                                        <p>
                                                                            Qty: {item.quantity}
                                                                        </p>

                                                                    </div>


                                                                </div>


                                                            ))
                                                        }



                                                        <div className="border-t mt-4 pt-4 flex justify-between">

                                                            <span>
                                                                Total
                                                            </span>


                                                            <b>
                                                                ₹{order.totalAmount}
                                                            </b>


                                                        </div>


                                                        {
                                                            order.status !== "Cancelled" && (

                                                                <div className="mt-4 flex justify-end">

                                                                    <button
                                                                        onClick={() =>
                                                                            window.open(
                                                                                `http://localhost:5000/api/orders/${order._id}/invoice`,
                                                                                "_blank"
                                                                            )
                                                                        }
                                                                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-semibold"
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


                                                                        } catch (error) {

                                                                            alert(
                                                                                error.response?.data?.message ||
                                                                                "Cancel Failed"
                                                                            );

                                                                        }

                                                                    }}

                                                                    className="bg-red-600 text-white px-5 py-2 rounded-xl font-semibold"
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


                            </div>

                        )
                    }



                </div>


            </div>


        </section>

    );

};


export default CustomerDashboard;