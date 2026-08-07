
 
import categories from "../data/categories";
import { Link } from "react-router-dom";
 

const CategorySection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">
        Shop by Category
      </h2>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/category/${category.slug}`}
            className="bg-white rounded-2xl py-3 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mx-auto object-contain"
            />

            <h3 className="mt-2 text-center text-sm font-semibold text-gray-700">
              {category.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;