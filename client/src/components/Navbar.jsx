import { Link } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";
import Deliverymin from "./navcomponents/Deliverymin";
import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";


const Navbar = () => {

  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      const value = search.trim();

      if (value) {
        navigate(`/search?q=${value}`);
      }
    }
  };

  const placeholders = [
    'Search "Milk"',
    'Search "Rice"',
    'Search "Sugar"',
    'Search "Coffee"',
    'Search "Maggi"',
    'Search "Biscuit"',
  ];

  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 1000);

    return () => clearInterval(interval);
  }, [placeholders.length]);



  const { cartItems } = useCart();

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center">

        {/* Left Side */}

        <Deliverymin />

        {/* Search */}
        <div className="hidden lg:flex flex-1 max-w-2xl mx-8 items-center bg-gray-100 border border-gray-200 rounded-xl px-4 py-3">
          <FiSearch className="text-gray-500 text-lg" />

          <input
            type="text"
            placeholder={placeholders[placeholderIndex]}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
            className="flex-1 bg-transparent outline-none ml-3 text-gray-700 placeholder:text-gray-400"
          />
        </div>

        {/* Right Side */}
        <div className="ml-auto flex items-center gap-2">

          {/* Mobile Search */}
          <div className="lg:hidden w-[180px] sm:w-[220px]">
            <div className="flex items-center h-10 bg-gray-100 border border-gray-200 rounded-xl px-3">

              <FiSearch
                size={18}
                className="text-gray-500 shrink-0"
              />

              <input
                type="search"
                placeholder={placeholders[placeholderIndex]}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleSearch}
                className="flex-1 ml-2 bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-400"
              />

            </div>
          </div>

          {/* Login */}
          <button className="p-2 rounded-lg hover:bg-gray-100 transition">
            <FiUser size={20} />
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            <FiShoppingCart size={20} />

            <span className="hidden sm:block">
              Cart
            </span>

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

        </div>

      </div>
    </header>
  );
};

export default Navbar;