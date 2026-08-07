import { useEffect, useState } from "react";
import { getCategories } from "../../services/categoryService";

const AddProduct = () => {
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    brand: "",
    mrp: "",
    price: "",
    stock: "",
    unit: "",
    weight: "",
    sku: "",
    description: "",
    featured: false,
    isTrending: false,
    status: true,
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const discount =
    formData.mrp && formData.price
      ? Math.round(((formData.mrp - formData.price) / formData.mrp) * 100)
      : 0;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Add Product</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">
          <div className="grid md:grid-cols-2 gap-6">

            <input className="border rounded-xl px-4 py-3" placeholder="Product Name" name="name" value={formData.name} onChange={handleChange} />

            <select className="border rounded-xl px-4 py-3" name="category" value={formData.category} onChange={handleChange}>
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>

            <input className="border rounded-xl px-4 py-3" placeholder="Brand" name="brand" value={formData.brand} onChange={handleChange}/>
            <input className="border rounded-xl px-4 py-3" placeholder="MRP" type="number" name="mrp" value={formData.mrp} onChange={handleChange}/>

            <input className="border rounded-xl px-4 py-3" placeholder="Selling Price" type="number" name="price" value={formData.price} onChange={handleChange}/>
            <input className="border rounded-xl px-4 py-3" placeholder="Stock" type="number" name="stock" value={formData.stock} onChange={handleChange}/>

            <select className="border rounded-xl px-4 py-3" name="unit" value={formData.unit} onChange={handleChange}>
              <option value="">Unit</option>
              <option value="kg">Kg</option>
              <option value="gm">Gram</option>
              <option value="ltr">Litre</option>
              <option value="ml">ML</option>
              <option value="packet">Packet</option>
              <option value="piece">Piece</option>
            </select>

            <input className="border rounded-xl px-4 py-3" placeholder="Weight" name="weight" value={formData.weight} onChange={handleChange}/>
            <input className="border rounded-xl px-4 py-3" placeholder="SKU" name="sku" value={formData.sku} onChange={handleChange}/>
            <input className="border rounded-xl px-4 py-3 bg-gray-100" readOnly value={`${discount}%`} />

            <div className="md:col-span-2">
              <textarea rows="5" className="w-full border rounded-xl px-4 py-3" placeholder="Description" name="description" value={formData.description} onChange={handleChange}/>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="font-semibold mb-4">Product Images</h2>
            <input type="file" multiple onChange={handleImageChange} className="w-full border rounded-xl p-3"/>
            <p className="text-sm text-gray-500 mt-3">{images.length} file(s) selected</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="font-semibold mb-4">Product Status</h2>

            <label className="flex gap-2 mb-3">
              <input type="checkbox" checked={formData.featured}
                onChange={(e)=>setFormData({...formData,featured:e.target.checked})}/>
              Featured
            </label>

            <label className="flex gap-2 mb-3">
              <input type="checkbox" checked={formData.isTrending}
                onChange={(e)=>setFormData({...formData,isTrending:e.target.checked})}/>
              Trending
            </label>

            <label className="flex gap-2 mb-5">
              <input type="checkbox" checked={formData.status}
                onChange={(e)=>setFormData({...formData,status:e.target.checked})}/>
              Active
            </label>

            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold">
              Save Product
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
