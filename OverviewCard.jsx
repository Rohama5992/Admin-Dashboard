const OverviewCard = ({ title, value }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md transform transition hover:scale-105">
    <h3 className="text-gray-500 dark:text-gray-400">{title}</h3>
    <p className="text-2xl font-bold mt-2">{value}</p>
  </div>
);

export default OverviewCard;