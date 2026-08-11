import { Link } from "react-router-dom";
import { FiPhone, FiMapPin, FiMail } from "react-icons/fi";
import logo from "../assets/logo.png";

const Footer = () => {

    return (
        <footer className="bg-green-50 text-gray-800 border-t border-green-200">

            {/* ================= DESKTOP FOOTER ================= */}

            <div className="hidden md:block">

                <div className="max-w-7xl mx-auto px-4 py-10">

                    <div className="grid grid-cols-4 gap-8">

                        {/* Shop Info */}

                        <div>

                            <img
                                src={logo}
                                alt="Amit Kirana"
                                className="h-12 mb-4 rounded-xl"
                            />

                            <p className="text-gray-600">
                                Fresh groceries delivered to your doorstep.
                            </p>

                        </div>


                        {/* Quick Links */}

                        <div>

                            <h3 className="font-bold text-lg mb-4 text-green-700">
                                Quick Links
                            </h3>

                            <div className="space-y-2 text-gray-600">

                                <Link to="/" className="block hover:text-green-700">
                                    Home
                                </Link>

                                <Link to="/cart" className="block hover:text-green-700">
                                    Cart
                                </Link>

                                <Link to="/customer/orders" className="block hover:text-green-700">
                                    My Orders
                                </Link>

                            </div>

                        </div>


                        {/* Customer */}

                        <div>

                            <h3 className="font-bold text-lg text-green-700 mb-4">
                                Customer
                            </h3>

                            <div className="space-y-2 text-gray-600">

                                <Link to="/login" className="block hover:text-green-700">
                                    Login
                                </Link>

                                <Link to="/register" className="block hover:text-green-700">
                                    Register
                                </Link>

                                <Link to="/admin/login" className="block hover:text-green-700">
                                    Admin Login
                                </Link>

                            </div>

                        </div>


                        {/* Contact */}

                        <div>

                            <h3 className="font-bold text-lg text-green-700 mb-4">
                                Contact
                            </h3>

                            <div className="space-y-3 text-gray-600">

                                <p className="flex gap-2 items-center">
                                    <FiPhone />
                                    77630 65059
                                </p>

                                <p className="flex gap-2 items-center">
                                    <FiMapPin />
                                    Nirmali, Bihar
                                </p>

                                <p className="flex gap-2 items-center">
                                    <FiMail />
                                    support@amitkirana.com
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>



            {/* ================= MOBILE FOOTER ================= */}

            <div className="md:hidden">

                <div className="px-4 py-8">

                    {/* Logo Section */}

                    <div className="text-center mb-8">

                        <img
                            src={logo}
                            alt="Amit Kirana"
                            className="h-12 mx-auto mb-3 rounded-xl"
                        />

                        <p className="text-gray-600 text-sm">
                            Fresh groceries delivered to your doorstep.
                        </p>

                    </div>


                    {/* Three Column */}

                    <div className="grid grid-cols-2 gap-3">

 



                        {/* Customer */}

                        <div className="text-center">

                            <h3 className="font-bold text-base text-green-700 mb-3">
                                Customer
                            </h3>

                            <div className="space-y-2 text-sm text-gray-600">

                                <Link to="/login" className="block">
                                    Login
                                </Link>

                                <Link to="/register" className="block">
                                    Register
                                </Link>

                                <Link to="/admin/login" className="block">
                                    Admin
                                </Link>

                            </div>

                        </div>



                        {/* Contact */}

                        <div className="text-center">

                            <h3 className="font-bold text-base text-green-700 mb-3">
                                Contact
                            </h3>

                           <div className="space-y-3 text-sm text-gray-600">

                                <p>
                                    📞 77630 65059
                                </p>

                                <p>
                                    📍 Nirmali
                                </p>

                                <p>
                                    ✉ Mail
                                </p>

                            </div>

                        </div>


                    </div>

                </div>

            </div>



            {/* Copyright */}

            <div className="border-t border-green-200 py-4 text-center text-gray-600 text-sm">

                © {new Date().getFullYear()} Amit Kirana. All rights reserved.

            </div>


        </footer>
    );

};

export default Footer;