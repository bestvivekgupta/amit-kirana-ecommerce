import React from 'react'
import { Link } from 'react-router-dom'
import { IoChevronDown } from "react-icons/io5";
import logo from "../../assets/logo.png";


function Deliverymin() {
  return (
    < >
           <div className="flex items-center gap-6">
      
                {/* Logo */}
                <Link to="/" className="shrink-0">
                  <img
                    src={logo}
                    alt="Amit Kirana"
                   className="h-12 w-auto"
                  />
                </Link>
      
                {/* Delivery */}
                <div className="hidden md:flex flex-col leading-tight cursor-pointer">
                  <span className="text-lg font-bold text-gray-900">
                    ⚡ Delivery in 180 mins
                  </span>
      
                  <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-black transition">
                    <span className="font-medium">
                      Delivering to Nirmali, Bihar
                    </span>
      
                    <IoChevronDown size={16} />
                  </button>
                </div>
      
              </div>
    </ >
  )
}

export default Deliverymin
