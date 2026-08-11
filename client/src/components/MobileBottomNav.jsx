import { Link, useLocation } from "react-router-dom";
import { FiShoppingCart, FiPackage, FiUser, FiHome } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";


const MobileBottomNav = () => {


    const { cartItems } = useCart();
    const location = useLocation();


    const totalItems = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const [user, setUser] = useState(null);


    useEffect(() => {

        const savedUser = localStorage.getItem("user");

        if (savedUser) {

            setUser(JSON.parse(savedUser));

        }

    }, []);



    return (


        <nav className="
            fixed
            bottom-0
            left-0
            right-0
            z-50
            md:hidden
            bg-white
            border-t
            shadow-lg
        ">



            <div className="grid grid-cols-4 h-16">



                {/* Home */}

                <Link

                    to="/"

                    className={`flex flex-col items-center justify-center text-sm ${location.pathname === "/"
                        ? "text-green-600"
                        : "text-gray-700"
                        }`}

                >

                    <FiHome size={22} />

                    <span>
                        Home
                    </span>


                </Link>






                {/* My Orders */}


                <Link

                    to="/customer/orders"

                    className={`flex flex-col items-center justify-center text-sm ${location.pathname === "/customer/orders"
                            ? "text-green-600"
                            : "text-gray-700"
                        }`}

                >

                    <FiPackage size={22} />

                    <span>
                        My Orders
                    </span>


                </Link>







                {/* Cart */}


                <Link

                    to="/cart"

                    className={`flex flex-col items-center justify-center text-sm ${location.pathname === "/cart"
                            ? "text-green-600"
                            : "text-gray-700"
                        }`}

                >


                    <div className="relative">


                        <FiShoppingCart size={22} />



                        {
                            totalItems > 0 && (


                                <span

                                    className={`flex flex-col items-center justify-center text-sm ${location.pathname === "/customer/dashboard" ||
                                            location.pathname === "/login"
                                            ? "text-green-600"
                                            : "text-gray-700"
                                        }`}

                                >

                                    {totalItems}


                                </span>


                            )
                        }


                    </div>



                    <span>
                        Cart
                    </span>



                </Link>









                {/* Profile */}


                <Link

                    to={user ? "/customer/dashboard" : "/login"}

                    className="flex flex-col items-center justify-center text-sm text-gray-700"

                >


                    <FiUser size={22} />


                    <span>

                        {
                            user ? user.name : "Profile"
                        }

                    </span>


                </Link>





            </div>


        </nav>


    );

};


export default MobileBottomNav;