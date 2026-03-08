import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import useLocalStorage from "../hooks/useLocalStorage";
import { filterProducts } from "../utils/helpers";
import { Link } from "react-router-dom";

const ProductManagement = () => {
  const [products, setProducts] = useLocalStorage("products", []);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const categories = [...new Set(products.map((p) => p.category))];
  const filtered = filterProducts(products, search, category);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Products</h1>
            <Link
              to="/add-product"
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Add Product
            </Link>
          </div>

          <div className="flex gap-4 mb-6">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border p-2 rounded flex-1"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border p-2 rounded"
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onDelete={handleDelete} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductManagement;