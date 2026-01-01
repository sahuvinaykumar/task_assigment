import React, { useEffect, useState } from "react";
import axios from "axios";

const UserDashboard = () => {
  const [dashboard, setDashboard] = useState({
    totalAssigned: 0,
    pending: 0,
    completed: 0,
    inProgress: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:5000/api/user/dashboard",
        {
          withCredentials: true // IMPORTANT (cookies)
        }
      );

      setDashboard(res.data.dashboard);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="text-center text-gray-600 mt-10 text-lg">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 mt-10 font-semibold">
        {error}
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Welcome 👋
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Total Assigned */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Total Assigned</p>
          <h3 className="text-3xl font-bold text-indigo-600 mt-2">
            {dashboard.totalAssigned}
          </h3>
        </div>

        {/* Pending */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Pending</p>
          <h3 className="text-3xl font-bold text-yellow-500 mt-2">
            {dashboard.pending}
          </h3>
        </div>

        {/* In Progress */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">In Progress</p>
          <h3 className="text-3xl font-bold text-blue-500 mt-2">
            {dashboard.inProgress}
          </h3>
        </div>

        {/* Completed */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Completed</p>
          <h3 className="text-3xl font-bold text-green-600 mt-2">
            {dashboard.completed}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
