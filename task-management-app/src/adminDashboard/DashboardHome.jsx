import { useEffect, useState } from "react";
import { CheckCircle, Clock, ListTodo } from "lucide-react";
import axios from "axios";

const DashboardHome = () => {
  const [stats, setStats] = useState({
    totalTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        setLoading(true);
        // Replace with your API URL
        const res = await axios.get("http://localhost:5000/api/admin/dashboard", {
          withCredentials: true, // if your API uses cookies
        });

        if (res.data.success) {
          setStats(res.data.data);
        } else {
          setError("Failed to fetch stats");
        }
      } catch (err) {
        setError(err.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  if (loading) return <p className="text-gray-500">Loading dashboard...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-800">
          Dashboard Overview 👋
        </h2>
        <p className="text-gray-500 mt-1">
          Track your tasks and productivity at a glance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Total Tasks */}
        <div className="group bg-white rounded-2xl p-6 shadow hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Tasks</p>
              <h3 className="text-3xl font-bold text-gray-800 mt-2">
                {stats.totalTasks}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600 group-hover:scale-110 transition">
              <ListTodo size={28} />
            </div>
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="group bg-white rounded-2xl p-6 shadow hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Pending Tasks</p>
              <h3 className="text-3xl font-bold text-yellow-500 mt-2">
                {stats.pendingTasks}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-yellow-100 text-yellow-600 group-hover:scale-110 transition">
              <Clock size={28} />
            </div>
          </div>
        </div>

        {/* Completed Tasks */}
        <div className="group bg-white rounded-2xl p-6 shadow hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Completed Tasks</p>
              <h3 className="text-3xl font-bold text-green-600 mt-2">
                {stats.completedTasks}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-green-100 text-green-600 group-hover:scale-110 transition">
              <CheckCircle size={28} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
