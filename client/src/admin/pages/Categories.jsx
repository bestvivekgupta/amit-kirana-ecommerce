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

  // satrt  image yaha se

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");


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

  const handleImageChange = (e) => {

    const file = e.target.files[0];


    if (file) {

      setImage(file);

      setPreview(
        URL.createObjectURL(file)
      );

    }


  };

  const handleSubmit = async () => {

    if (!name.trim()) return;

    try {

      setLoading(true);

      const formData = new FormData();


      formData.append(
        "name",
        name
      );


      formData.append(
        "slug",
        name.toLowerCase().replace(/\s+/g, "-")
      );


      if (image) {

        formData.append(
          "image",
          image
        );

      }


      if (editId) {

  await updateCategory(
    editId,
    formData
  );

} else {

  await createCategory(
    formData
  );

}

      setName("");
      setEditId(null);
      fetchCategories();
setImage(null);
setPreview("");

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

    setImage(null);

    setPreview("");

  };



  return (

    <div>

      <div className="flex md:items-center">
        <h1 className="text-3xl font-bold mb-8 ">
          Categories
        </h1>


        <div className="md:ml-auto text-green-700 w-full md:w-56 px-4   py-1 rounded-xl text-sm font-semibold">
          Total Categories: {categories.length}
        </div>


      </div>




      <div className="bg-white rounded-2xl shadow p-4 mb-5">


        <h2 className="text-lg font-semibold mb-3">
          Add New Category
        </h2>



        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


          <div className="flex flex-col md:flex-row md:items-center gap-2">


            <input
              type="text"
              placeholder="Category Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full md:w-96 border rounded-xl px-3 py-2 outline-none focus:border-green-600"
            />

            <input

              type="file"

              accept="image/*"

              onChange={handleImageChange}

              className="border rounded-xl px-3 py-2"

            />

            {
              preview && (

                <img

                  src={preview}

                  className="w-20 h-20 rounded-xl object-cover"

                />

              )
            }

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 w-full md:w-46 text-white rounded-xl px-4 py-2 text-sm font-semibold"
            >
              {
                loading
                  ?
                  "Saving..."
                  :
                  editId
                    ?
                    "Update Category"
                    :
                    "Add Category"
              }
            </button>
            {
              editId && (

                <button
                  onClick={handleCancel}
                  className="bg-gray-500 hover:bg-gray-600  text-white rounded-xl px-4 py-2"
                >
                  Cancel
                </button>

              )
            }





          </div>






        </div>


      </div>





      <div className="bg-white rounded-xl shadow overflow-x-auto">


        <table className="w-full">


          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-3">
                No
              </th>

              <th className="text-left p-3">
                Category
              </th>

              <th className="text-left p-3">
                Status
              </th>

              <th className="text-center p-3">
                Action
              </th>

            </tr>

          </thead>



          <tbody>


            {
              categories.length > 0 ?

                categories.map((item, index) => (

                  <tr
                    key={item._id}
                    className="border-t"
                  >


                    <td className="p-3">
                      {index + 1}
                    </td>


                    <td className="p-3">
                      {item.name}
                    </td>


                    <td className="p-3">

                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        Active
                      </span>

                    </td>


                    <td className="p-3">

                      <div className="flex justify-center gap-2">


                        <button
                          onClick={() => {

                            setEditId(item._id);

                            setName(item.name);

                            setPreview(item.image);

                          }}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-sm"
                        >
                          Edit
                        </button>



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

                :

                <tr>

                  <td
                    colSpan="4"
                    className="text-center p-6 text-gray-500"
                  >
                    No Categories Found
                  </td>

                </tr>

            }


          </tbody>


        </table>


      </div>


    </div>

  );

};


export default Categories;