import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { getProducts } from "../services/productService";

const BestSelling = () => {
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


  <div className="flex items-center justify-between mb-6">

    <h2 className="text-2xl font-bold">
      Best Selling
    </h2>


     

  </div>



  <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-3">


    {
      products.map((product)=>(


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


  <div className="flex items-center justify-between mb-4">


    <h2 className="text-xl font-bold">
      Best Selling
    </h2>


  </div>




  <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-3">


    {
      products.map((product)=>(


        <div

          key={product._id}

          className="min-w-[160px]"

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

export default BestSelling;