import { useParams } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { getProductsByCategory } from "../services/productService";

const CategoryPage = () => {
  const { slug } = useParams();

const filteredProducts = getProductsByCategory(slug);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">

      <h1 className="text-3xl font-bold capitalize mb-8">
        {slug}
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">

        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            image={product.image}
            name={product.name}
            weight={product.weight}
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