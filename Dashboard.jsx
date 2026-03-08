import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import OverviewCard from "../components/OverviewCard";
import useLocalStorage from "../hooks/useLocalStorage";

const Dashboard = () => {
  const [products] = useLocalStorage("products", []);

  const totalProducts = products.length;
  const categories = [...new Set(products.map((p) => p.category))].length;
  const recentActivity = 3;

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <OverviewCard title="Total Products" value={totalProducts} />
          <OverviewCard title="Categories" value={categories} />
          <OverviewCard title="Recent Activity" value={recentActivity} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;