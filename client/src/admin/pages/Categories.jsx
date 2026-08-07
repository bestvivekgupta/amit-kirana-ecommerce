import { useEffect, useState } from "react";
import {
  getCategories,
  createCategory,
  deleteCategory,
  updateCategory,
} from "../../services/categoryService";


const Categories = () => {
  const [name, setName] = useState("");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);

  // ===========================
  // Get Categories
  // ===========================
  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // ===========================
  // Add Category
  // ===========================
  const handleSubmit = async () => {
    if (!name.trim()) return;

    try {
      setLoading(true);

      const data = {
        name,
        slug: name.toLowerCase().replace(/\s+/g, "-"),
        image: "",
      };

      if (editId) {
        await updateCategory(editId, data);
      } else {
        await createCategory(data);
      }

      setName("");
      setEditId(null);

      fetchCategories();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {

      await deleteCategory(id);

      fetchCategories();

    } catch (error) {

      console.log(error);

      alert("Delete Failed");

    }

  };

  const handleCancel = () => {
    setEditId(null);
    setName("");
  };
  return (
    <div>
      {/* Heading */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">
          Categories
        </h1>
      </div>

      {/* Add Category */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">

        <h2 className="text-xl font-semibold mb-5">
          Add New Category
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Category Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-xl px-4 py-3 outline-none focus:border-green-600"
          />

          <div className="flex gap-3">

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white rounded-xl px-6 py-3 font-semibold"
            >
              {loading
                ? "Saving..."
                : editId
                  ? "Update Category"
                  : "Add Category"}
            </button>

            {editId && (
              <button
                onClick={handleCancel}
                className="bg-gray-500 hover:bg-gray-600 text-white rounded-xl px-6 py-3"
              >
                Cancel
              </button>
            )}

          </div>

        </div>

      </div>

      {/* Category Table */}

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-4">
                No
              </th>

              <th className="text-left p-4">
                Category
              </th>

              <th className="text-left p-4">
                Status
              </th>

              <th className="text-center p-4">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {categories.length > 0 ? (

              categories.map((item, index) => (

                <tr
                  key={item._id}
                  className="border-t"
                >

                  <td className="p-4">
                    {index + 1}
                  </td>

                  <td className="p-4">
                    {item.name}
                  </td>

                  <td className="p-4">

                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">

                      Active

                    </span>

                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-3">

                      <button
                        onClick={() => {
                          setEditId(item._id);
                          setName(item.name);
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>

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
                  colSpan="4"
                  className="text-center p-6 text-gray-500"
                >
                  No Categories Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Categories;