import { Link } from "react-router-dom";
import Login from "./Login";

const Landing = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-100 to-purple-100 px-4">
      <div className="w-full max-w-4xl grid md:grid-cols-2 bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl overflow-hidden">
        
        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-center p-10 bg-gradient-to-br from-indigo-600 to-blue-600 text-white">
          <h1 className="text-4xl font-extrabold mb-4 leading-tight">
            Task Management App
          </h1>
          <p className="text-lg opacity-90 mb-6">
            Organize your work, manage priorities, and stay productive — all in one place.
          </p>

          <ul className="space-y-3 text-sm">
            <li>✅ Create & manage tasks easily</li>
            <li>✅ Priority-based task handling</li>
            <li>✅ Secure authentication</li>
            <li>✅ Clean & modern dashboard</li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="p-8 sm:p-10">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">
            Welcome Back 👋
          </h2>
          <p className="text-center text-gray-500 mb-6">
            Login to continue managing your tasks
          </p>

          <Login />

          <p className="text-center text-sm text-gray-600 mt-6">
            New here?{" "}
            <Link
              to="/signup"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Landing;
