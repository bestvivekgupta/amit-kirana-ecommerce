import ProductCard from "./ProductCard";

import Bread from "../assets/Slice-2_10.png";
import Masala from "../assets/Slice-11.png";
import { getAllProducts } from "../services/productService";

const products = getAllProducts();
 

const BestSelling = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 py-8">

            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">
                    Best Selling
                </h2>

                <button className="text-green-600 font-semibold hover:underline">
                    View All
                </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                {products.map((product) => (
                    <ProductCard
                        id={product.id}
                        key={product.id}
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

export default BestSelling;