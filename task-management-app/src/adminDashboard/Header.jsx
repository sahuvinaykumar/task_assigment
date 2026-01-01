import { useNavigate } from "react-router-dom";
const Header = () => {
  const navigate = useNavigate();
  return (
    <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold text-gray-700">
        Task Management Dashboard
      </h1>

      <div className="flex items-center gap-4">
        <span className="text-gray-600 text-sm">Admin</span>
        <button
          onClick={() => (
            navigate("/")
          )}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
