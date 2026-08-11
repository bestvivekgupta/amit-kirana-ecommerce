import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../services/categoryService";

const CategorySection = () => {


const [categories, setCategories] = useState([]);


useEffect(() => {

const fetchCategories = async () => {

try {

const res = await getCategories();

setCategories(res.data.data);

} catch(error) {

console.log(error);

}

};


fetchCategories();


}, []);


 
  return (
    <>
      {/* ================= DESKTOP CATEGORY ================= */}

      <div className="hidden md:block max-w-7xl mx-auto px-4 py-3">


        <h1 className="text-2xl font-bold mb-4 px-4">Shop by Category</h1>

        <div className="grid grid-cols-4 lg:grid-cols-10 gap-4">

          

          {categories.map((category) => (

            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="bg-white rounded-xl    hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >

              <img
                src={category.image}
                alt={category.name}
                className="w-full  rounded-xl  mx-auto object-contain"
              />


              <h3 className="mt-1 mb-1 text-center text-sm font-semibold text-gray-700">
                {category.name}
              </h3>


            </Link>

          ))}

        </div>

      </div>




      {/* ================= MOBILE CATEGORY ================= */}

      <div className="md:hidden max-w-7xl mx-auto px-4 py-3">

        <div className="grid grid-cols-4 gap-3">

          {categories.map((category) => (

            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="bg-white rounded-xl   shadow-sm"
            >

              <img
                src={category.image}
                alt={category.name}
                className="w-full mx-auto rounded-xl  object-contain"
              />


              <h3 className="mt-1 mb-1 text-center text-xs font-semibold text-gray-700">
                {category.name}
              </h3>


            </Link>

          ))}

        </div>

      </div>
    </>
  );
};

export default CategorySection;