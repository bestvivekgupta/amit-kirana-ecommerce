import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import API from "../services/api";

const CategoryPage = () => {
  const { slug } = useParams();

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await API.get(`/products/category/${slug}`);
      setProducts(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [slug]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">

      <h1 className="text-3xl font-bold capitalize mb-8">
        {slug}
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">

        {products.map((product) => (

          <ProductCard
            key={product._id}
            id={product._id}
            image={product.images?.[0]}
            name={product.name}
            weight={`${product.weight} ${product.unit}`}
            price={product.price}
            mrp={product.mrp}
            discount={product.discount}
          />

        ))}

      </div>

    </section>
  );
};

export default CategoryPage;