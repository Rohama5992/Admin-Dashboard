import DarkModeToggle from "./DarkModeToggle";

const Navbar = () => {
  return (
    <header className="flex justify-between items-center p-4 bg-white dark:bg-gray-800 shadow-md">
      <h2 className="text-xl font-bold">Admin Panel</h2>
      <DarkModeToggle />
    </header>
  );
};

export default Navbar;