import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";


const Login = () => {


  const [mobile, setMobile] = useState("");

  const navigate = useNavigate();



  const handleLogin = async () => {


    if (!mobile) {

      alert("Please enter mobile number");

      return;

    }



    try {


      const res = await API.post(
        "/auth/customer-login",
        {
          mobile
        }
      );



      console.log(res.data);



      // Save Login Data

      localStorage.setItem(
        "token",
        res.data.token
      );


      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );


      // ==========================
      // Merge Guest Cart
      // ==========================

      const guestCart = JSON.parse(
        localStorage.getItem("guestCart")
      ) || [];


      if (guestCart.length > 0) {


        for (const item of guestCart) {


          await API.post(
            "/cart",
            item
          );


        }


        localStorage.removeItem(
          "guestCart"
        );


      }


      alert("Login Successful");



      window.location.href = "/";



    } catch (error) {


      console.log(error);



      if (
        error.response?.data?.newUser
      ) {

        navigate("/register", {

          state: {
            mobile: mobile
          }

        });


        return;

      }



      alert(
        error.response?.data?.message ||
        "Login Failed"
      );


    }


  };



  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">


      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">


        <h1 className="text-3xl font-bold text-center mb-6">
          Login
        </h1>



        <input

          type="text"

          placeholder="Enter Mobile Number"

          value={mobile}

          onChange={(e) => setMobile(e.target.value)}

          className="w-full border rounded-lg p-3 mb-4"

        />



        <button

          onClick={handleLogin}

          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold"

        >

          Login

        </button>


      </div>


    </div>

  );

};


export default Login;