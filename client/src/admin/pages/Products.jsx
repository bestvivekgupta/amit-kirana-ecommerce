import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getProducts,
  deleteProduct,
} from "../../services/productService";

const Products = () => {
  const [products, setProducts] = useState([]);

  // ==========================
  // Fetch Products
  // ==========================
  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ==========================
  // Delete Product
  // ==========================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(id);

      alert("Product Deleted Successfully");

      fetchProducts();
    } catch (error) {
      console.log(error);

      alert("Delete Failed");
    }
  };

  return (

    <>


      {/* ================= DESKTOP ================= */}

      <div className="hidden md:block">

        <div>
          {/* Heading */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">
              Products
            </h1>

            <Link
              to="/admin/products/add"
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-semibold"
            >
              + Add Product
            </Link>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow overflow-hidden">

            <table className="w-full">

              <thead className="bg-gray-100">

                <tr>

                  <th className="p-4 text-left">
                    No
                  </th>

                  <th className="p-4 text-left">
                    Product
                  </th>

                  <th className="p-4 text-left">
                    Category
                  </th>

                  <th className="p-4 text-left">
                    Brand
                  </th>

                  <th className="p-4 text-left">
                    Price
                  </th>

                  <th className="p-4 text-left">
                    Stock
                  </th>

                  <th className="p-4 text-left">
                    Status
                  </th>

                  <th className="p-4 text-center">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {products.length > 0 ? (

                  products.map((item, index) => (

                    <tr
                      key={item._id}
                      className="border-t hover:bg-gray-50"
                    >

                      <td className="p-4">
                        {index + 1}
                      </td>

                      <td className="p-4 font-medium">
                        {item.name}
                      </td>

                      <td className="p-4">
                        {item.category?.name}
                      </td>

                      <td className="p-4">
                        {item.brand}
                      </td>

                      <td className="p-4">
                        ₹{item.price}
                      </td>

                      <td className="p-4">
                        {item.stock}
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${item.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                            }`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="p-4">

                        <div className="flex justify-center gap-2">

                          <Link
                            to={`/admin/products/edit/${item._id}`}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() => handleDelete(item._id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="8"
                      className="text-center p-6 text-gray-500"
                    >
                      No Products Found
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>





      {/* ================= MOBILE ================= */}

      <div className="md:hidden">

        <div>
          {/* Heading */}
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-xl font-bold">
              Products
            </h1>

            <Link
              to="/admin/products/add"
           className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-semibold"
            >
              + Add Product
            </Link>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl shadow overflow-hidden">

            <table className="w-full">

              <thead className="bg-gray-100">

                <tr>

                  <th className="p-2 text-left text-sm">
                    No
                  </th>

                  <th className="p-2 text-left text-sm">
                    Product
                  </th>

                  

                 

                 <th className="p-2 text-left text-sm">
                    Price
                  </th>

                   

                  

                  <th className="p-2 text-left text-sm">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {products.length > 0 ? (

                  products.map((item, index) => (

                    <tr
                      key={item._id}
                      className="border-t hover:bg-gray-50"
                    >

                      <td className="p-4">
                        {index + 1}
                      </td>

                      <td className="p-4 font-medium">
                        {item.name}
                      </td>

                       

                       

                      <td className="p-4">
                        ₹{item.price}
                      </td>

                       

                      

                    <td className="p-2 text-sm">

                        <div className="flex justify-center gap-2">

                          <Link
                            to={`/admin/products/edit/${item._id}`}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-sm"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() => handleDelete(item._id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-sm"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="8"
                      className="text-center p-6 text-gray-500"
                    >
                      No Products Found
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>


     </>

  );
};

export default Products;