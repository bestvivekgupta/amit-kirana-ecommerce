import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import API from "../services/api";
import ProductCard from "../components/ProductCard";

const SearchPage = () => {
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q") || "";

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");

      const filtered = res.data.data.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase())
      );

      setProducts(filtered);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [query]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">

      <h1 className="text-3xl font-bold mb-8">
        Search Result : "{query}"
      </h1>

      {products.length === 0 ? (

        <div className="text-center py-20">

          <h2 className="text-2xl font-semibold">
            No Product Found
          </h2>

        </div>

      ) : (

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">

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

      )}

    </section>
  );
};

export default SearchPage;