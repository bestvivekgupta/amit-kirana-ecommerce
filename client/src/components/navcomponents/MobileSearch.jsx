import { FiSearch } from "react-icons/fi";
import { useEffect, useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";


const MobileSearch = ({
    search,
    setSearch,
    placeholder,
    handleSearch
}) => {


    const [products,setProducts] = useState([]);

    const [suggestions,setSuggestions] = useState([]);

    const navigate = useNavigate();



    useEffect(()=>{


        const fetchProducts = async()=>{


            try{


                const res = await API.get(
                    "/products"
                );


                setProducts(
                    res.data.data || []
                );


            }catch(error){

                console.log(error);

            }


        };


        fetchProducts();


    },[]);





    const handleInput = (e)=>{


        const value = e.target.value;


        setSearch(value);



        if(value.length > 1){


            const result = products.filter((item)=>

                item.name
                .toLowerCase()
                .includes(
                    value.toLowerCase()
                )

            );


            setSuggestions(result.slice(0,5));


        }
        else{


            setSuggestions([]);


        }


    };





    return (


        <div className="relative w-full">


            <div className="flex items-center bg-gray-100 border border-gray-200 rounded-xl px-4 py-3">


                <FiSearch className="text-gray-500"/>


                <input

                    type="text"

                    placeholder={placeholder}

                    value={search}

                    onChange={handleInput}

                    onKeyDown={handleSearch}

                    className="
                    flex-1
                    bg-transparent
                    outline-none
                    ml-2
                    text-sm
                    "

                />


            </div>





            {
                suggestions.length > 0 && (


                    <div className="
                    absolute
                    top-full
                    left-0
                    right-0
                    bg-gray-100 border border-gray-200 rounded-xl
                    mt-2
                    shadow-lg
                    z-50
                    ">



                    {
                        suggestions.map((item)=>(


                            <div

                                key={item._id}

                                onClick={()=>{

                                    navigate(
                                        `/product/${item._id}`
                                    );

                                    setSearch("");

                                    setSuggestions([]);

                                }}

                                className="
                                px-4
                                py-3
                                hover:bg-gray-100
                                cursor-pointer
                                
                                "

                            >

                                {item.name}


                            </div>


                        ))
                    }



                    </div>


                )
            }




        </div>


    );

};


export default MobileSearch;