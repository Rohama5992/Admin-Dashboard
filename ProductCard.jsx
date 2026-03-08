import { Link } from "react-router-dom";

const ProductCard = ({ product, onDelete }) => (
  <div className="bg-white dark:bg-gray-800 p-4 rounded shadow hover:shadow-lg transition transform hover:-translate-y-1">
    {product.image && <img src={product.image} alt={product.name} className="h-40 w-full object-cover rounded" />}
    <h2 className="text-lg font-bold mt-2">{product.name}</h2>
    <p className="text-gray-500 dark:text-gray-400">${product.price}</p>
    <p className="text-gray-400 text-sm">{product.category}</p>
    <div className="flex justify-between mt-4">
      <Link to={`/product/${product.id}`} className="text-blue-500 hover:underline">
        Edit
      </Link>
      <button onClick={() => onDelete(product.id)} className="text-red-500 hover:underline">
        Delete
      </button>
    </div>
  </div>
);

export default ProductCard;