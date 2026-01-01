import { useNavigate } from "react-router-dom";
const UserHeader = () => {
  const navigate = useNavigate();
  return (
    <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold text-gray-700">
        User Dashboard
      </h1>

      <button
        onClick={() => (
          navigate("/")
        )}
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
        Logout
      </button>
    </header>
  );
};

export default UserHeader;
