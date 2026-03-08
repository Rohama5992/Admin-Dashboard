import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AddProduct from "./pages/AddEditProduct";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex">
        
        <Sidebar />

        <div className="flex-1 p-6">

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/add-product" element={<AddEditProduct />} />
            <Route path="/edit-product/:id" element={<AddProduct />} />
          </Routes>

        </div>

      </div>
    </BrowserRouter>
  );
}