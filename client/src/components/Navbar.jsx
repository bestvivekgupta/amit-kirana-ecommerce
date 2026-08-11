import { Link } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";
import Deliverymin from "./navcomponents/Deliverymin";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import MobileSearch from "./navcomponents/MobileSearch";
import API from "../services/api";


const Navbar = () => {


  const navigate = useNavigate();


  const [user, setUser] = useState(null);


  const [search, setSearch] = useState("");

  const [products, setProducts] = useState([]);

  const [suggestions, setSuggestions] = useState([]);



  // =========================
  // Load User
  // =========================

  useEffect(() => {


    const savedUser = localStorage.getItem("user");


    if (savedUser) {

      setUser(JSON.parse(savedUser));

    }


  }, []);

  useEffect(() => {


    const fetchProducts = async () => {


      try {


        const res = await API.get("/products");


        setProducts(
          res.data.data || []
        );


      } catch (error) {

        console.log(error);

      }


    };


    fetchProducts();


  }, []);



  // =========================
  // Logout
  // =========================

  const handleLogout = () => {


    localStorage.removeItem("token");

    localStorage.removeItem("user");


    setUser(null);


    navigate("/login");


  };





  // =========================
  // Search
  // =========================


  const handleSearch = (e) => {


    if (e.key === "Enter") {


      const value = search.trim();


      if (value) {

        navigate(`/search?q=${value}`);

      }

    }

  };


  const handleSearchInput = (e) => {


    const value = e.target.value;


    setSearch(value);



    if (value.length > 1) {


      const result = products.filter((item) =>

        item.name
          .toLowerCase()
          .includes(
            value.toLowerCase()
          )

      );


      setSuggestions(
        result.slice(0, 5)
      );


    }
    else {


      setSuggestions([]);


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


      setPlaceholderIndex(
        (prev) => (prev + 1) % placeholders.length
      );


    }, 1000);



    return () => clearInterval(interval);


  }, []);







  const { cartItems } = useCart();



  const totalItems = cartItems.reduce(

    (total, item) => total + item.quantity,

    0

  );





  return (


    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">


      {/* ================= DESKTOP NAVBAR ================= */}

      <div className="hidden md:block">


        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center">


          {/* Left */}

          <Deliverymin />



          {/* Desktop Search */}

          <div className="hidden lg:flex relative flex-1 max-w-2xl mx-8 items-center bg-gray-100 border border-gray-200 rounded-xl px-4 py-3">


            <FiSearch className="text-gray-500 text-lg" />


            <input

              type="text"

              placeholder={placeholders[placeholderIndex]}

              value={search}

              // start change 
              onChange={handleSearchInput}

              onKeyDown={handleSearch}

              className="flex-1 bg-transparent outline-none ml-3 text-gray-700"

            />
            {
              suggestions.length > 0 && (

                <div className="
absolute
top-full
left-0
right-0
bg-white
 
rounded-xl
mt-2
shadow-lg
z-50
overflow-hidden
">

                  {
                    suggestions.map((item) => (

                      <div
                        key={item._id}
                        className="px-4 py-3 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {

                          navigate(`/product/${item._id}`);

                          setSearch("");

                          setSuggestions([]);

                        }}
                      >

                        {item.name}

                      </div>

                    ))
                  }

                </div>

              )
            }


          </div>




          {/* Right */}

          <div className="ml-auto flex items-center gap-2">


            {/* User */}

            {
              user ? (

                <Link
                  to="/customer/dashboard"
                  className="flex items-center gap-2 px-3 py-2 hover:text-green-600"
                >

                  <FiUser size={20} />

                  <span className="font-medium">
                    {user.name}
                  </span>

                </Link>


              ) : (


                <button
                  onClick={() => navigate("/login")}
                  className="p-2 rounded-lg hover:bg-gray-100"
                >

                  <FiUser size={20} />

                </button>


              )
            }



            {/* Cart */}

            <Link

              to="/cart"

              className="relative flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg"

            >

              <FiShoppingCart size={20} />

              <span>
                Cart
              </span>


              {
                totalItems > 0 && (

                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">

                    {totalItems}

                  </span>

                )
              }


            </Link>


          </div>


        </div>


      </div>





      {/* ================= MOBILE NAVBAR ================= */}

      <div className="md:hidden px-2 py-2">


        {/* Top Row */}

        <div className="flex items-center gap-3 ">


          {/* Delivery */}

          <div className="w-24 shrink-0">

            <Deliverymin />

          </div>




          {/* Mobile Search */}

          <div className="flex-1 min-w-0 ">

            <MobileSearch

              search={search}

              setSearch={setSearch}

              placeholder={placeholders[placeholderIndex]}

              handleSearch={handleSearch}

            />

          </div>


        </div>





        {/* User */}

        {/* {
    user ? (

      <Link to="/customer/dashboard">

        <FiUser size={20} />

      </Link>


    ) : (

      <button onClick={() => navigate("/login")}>

        <FiUser size={20} />

      </button>

    )
  } */}







        {/* Cart */}

        {/* <Link

    to="/cart"

    className="relative bg-green-600 text-white p-2 rounded-lg"

  >

    <FiShoppingCart size={20} />


    {
      totalItems > 0 && (

        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">

          {totalItems}

        </span>

      )
    }


  </Link> */}



      </div>


    </header>


  );

};


export default Navbar;