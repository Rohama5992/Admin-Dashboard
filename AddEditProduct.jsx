import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const AddEditProduct = () => {
  const [products, setProducts] = useLocalStorage("products", []);
  const { id } = useParams();
  const navigate = useNavigate();

  const existing = products.find((p) => p.id === id);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
  });

  useEffect(() => {
    if (existing) setForm(existing);
  }, [existing]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files[0]) {
      const reader = new FileReader();
      reader.onload = () => setForm({ ...form, image: reader.result });
      reader.readAsDataURL(files[0]);
    } else setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.category)
      return alert("All fields required!");

    if (existing) {
      setProducts(products.map((p) => (p.id === id ? form : p)));
    } else {
      setProducts([...products, { ...form, id: Date.now().toString() }]);
    }
    navigate("/products");
  };

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col p-6">
        <Navbar />
        <h1 className="text-2xl font-bold mb-4">
          {existing ? "Edit" : "Add"} Product
        </h1>
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-gray-800 p-6 rounded shadow-md max-w-lg"
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-2 mb-4 rounded"
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            className="w-full border p-2 mb-4 rounded"
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="w-full border p-2 mb-4 rounded"
          />
          <input type="file" name="image" onChange={handleChange} className="mb-4" />
          {form.image && (
            <img src={form.image} alt="preview" className="h-32 mb-4 object-cover" />
          )}
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            {existing ? "Update" : "Add"} Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddEditProduct;