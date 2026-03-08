import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const menu = [
    { name: "Dashboard", path: "/" },
    { name: "Products", path: "/products" },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 min-h-screen p-4 shadow-lg">
      <h1 className="text-2xl font-bold mb-8">Admin</h1>
      <nav className="flex flex-col gap-4">
        {menu.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`p-2 rounded hover:bg-blue-500 hover:text-white transition-colors ${
              location.pathname === item.path
                ? "bg-blue-500 text-white"
                : "text-gray-800 dark:text-gray-200"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;