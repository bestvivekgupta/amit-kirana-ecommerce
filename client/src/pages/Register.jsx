import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";

const cities = {

    Bihar: [
        "Nirmali",
        "Supaul",
         
    ],

  

};

const Register = () => {


    const navigate = useNavigate();

    const location = useLocation();


    const mobileFromLogin =
        location.state?.mobile || "";



    const [formData, setFormData] = useState({

        name: "",

        mobile: mobileFromLogin,

        address: "",

        city: "",

        state: "",

        pincode: ""

    });





    const handleChange = (e) => {


        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });


    };





    const handleRegister = async () => {


        try {


            const res = await API.post(

                "/auth/customer-register",

                formData

            );



            localStorage.setItem(

                "token",

                res.data.token

            );


            localStorage.setItem(

                "user",

                JSON.stringify(res.data.user)

            );



            alert("Account Created");


            window.location.href = "/";


        } catch (error) {


            console.log(error);


            alert(

                error.response?.data?.message ||

                "Registration Failed"

            );


        }


    };




    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">


            <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">


                <h1 className="text-3xl font-bold text-center mb-6">

                    Create Account

                </h1>



                <input

                    name="name"

                    placeholder="Full Name"

                    value={formData.name}

                    onChange={handleChange}

                    className="w-full border rounded-lg p-3 mb-3"

                />



                <input

                    name="mobile"

                    value={formData.mobile}

                    disabled

                    className="w-full border rounded-lg p-3 mb-3 bg-gray-100"

                />



                <input

                    name="address"

                    placeholder="Address"

                    value={formData.address}

                    onChange={handleChange}

                    className="w-full border rounded-lg p-3 mb-3"

                />



                <select
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 mb-4"
                >

                    <option value="">
                        Select City
                    </option>


                    {
                        cities[formData.state]?.map((city) => (

                            <option key={city} value={city}>
                                {city}
                            </option>

                        ))
                    }


                </select>



                <select
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 mb-4"
                >

                    <option value="">
                        Select State
                    </option>

                    <option value="Bihar">
                        Bihar
                    </option>

                  


                </select>


                <input

                    name="pincode"

                    placeholder="Pincode"

                    value={formData.pincode}

                    onChange={handleChange}

                    className="w-full border rounded-lg p-3 mb-3"

                />



                <button

                    onClick={handleRegister}

                    className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold"

                >

                    Create Account

                </button>


            </div>


        </div>

    );

};


export default Register;