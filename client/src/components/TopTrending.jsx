import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { getProducts } from "../services/productService";


const TopTrending = () => {


    const [products, setProducts] = useState([]);



    useEffect(() => {

        fetchProducts();

    }, []);



    const fetchProducts = async () => {

        try {


            const res = await getProducts();


            setProducts(res.data.data);


        } catch (error) {

            console.log(error);

        }


    };




    return (

        <section>



            {/* ================= DESKTOP ================= */}


            <div className="hidden md:block max-w-7xl mx-auto px-4 py-8">


                <h2 className="text-2xl font-bold mb-6">
                    Top Trending
                </h2>



                <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-3">



                    {
                        products.map((product) => (


                            <div

                                key={product._id}

                                className="min-w-[220px]"

                            >


                                <ProductCard

                                    id={product._id}

                                    image={product.images?.[0]}

                                    name={product.name}

                                    weight={`${product.weight} ${product.unit}`}

                                    price={product.price}

                                    mrp={product.mrp}

                                    discount={product.discount}

                                />


                            </div>


                        ))

                    }



                </div>


            </div>





            {/* ================= MOBILE ================= */}


            <div className="md:hidden max-w-7xl mx-auto px-4 py-8">


                <h2 className="text-xl font-bold mb-4">
                    Top Trending
                </h2>



                <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-3">


                    {
                        products.map((product) => (


                            <div

                                key={product._id}

                                className="min-w-[140px]"

                            >


                                <ProductCard

                                    id={product._id}

                                    image={product.images?.[0]}

                                    name={product.name}

                                    weight={`${product.weight} ${product.unit}`}

                                    price={product.price}

                                    mrp={product.mrp}

                                    discount={product.discount}

                                />


                            </div>


                        ))

                    }



                </div>


            </div>




        </section>

    );


};


export default TopTrending;