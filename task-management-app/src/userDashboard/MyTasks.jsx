import { useEffect, useState } from "react";
import {
  CheckCircle,
  Clock,
  AlertCircle,
  Filter,
  Loader2
} from "lucide-react";
import api from "../api/axios";

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [error, setError] = useState("");

  /* ================= FETCH TASKS ================= */
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get("/user/get-tasks");
      setTasks(res.data.tasks || []);
    } catch (err) {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  /* ================= FILTER BY PRIORITY ================= */
  const fetchByPriority = async (priority) => {
    if (priority === "all") {
      fetchTasks();
      return;
    }

    try {
      setLoading(true);
      const res = await api.get(`/user/tasks/priority/${priority}`);
      setTasks(res.data.tasks || []);
    } catch (err) {
      setError("Failed to filter tasks");
    } finally {
      setLoading(false);
    }
  };

  /* ================= UPDATE STATUS ================= */
  const updateStatus = async (taskId, status) => {
    try {
      await api.patch(`/user/tasks/status/${taskId}`, { status });

      setTasks((prev) =>
        prev.map((task) =>
          task._id === taskId ? { ...task, status } : task
        )
      );
    } catch (err) {
      alert("Failed to update task status");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  /* ================= UI HELPERS ================= */
  const priorityStyle = (priority) => {
    if (priority === "high") return "bg-red-100 text-red-700";
    if (priority === "medium") return "bg-yellow-100 text-yellow-700";
    return "bg-green-100 text-green-700";
  };

  const statusStyle = (status) => {
    if (status === "completed")
      return "bg-green-100 text-green-700";
    if (status === "in-progress")
      return "bg-blue-100 text-blue-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            My Tasks
          </h2>
          <p className="text-gray-500">
            View and manage your assigned tasks
          </p>
        </div>

        {/* FILTER */}
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-500" />
          <select
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value);
              fetchByPriority(e.target.value);
            }}
            className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="flex justify-center py-10 text-gray-500">
          <Loader2 className="animate-spin mr-2" />
          Loading tasks...
        </div>
      )}

      {/* ERROR */}
      {!loading && error && (
        <div className="text-center text-red-500">{error}</div>
      )}

      {/* TASK LIST */}
      {!loading && tasks.length === 0 && (
        <div className="text-center text-gray-500 py-10">
          No tasks assigned
        </div>
      )}

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white rounded-xl shadow p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:shadow-md transition"
          >
            {/* LEFT */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                {task.title}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Due:{" "}
                {new Date(task.dueDate).toLocaleDateString()}
              </p>

              <div className="flex gap-2 mt-3 flex-wrap">
                <span
                  className={`px-2 py-1 text-xs rounded ${priorityStyle(
                    task.priority
                  )}`}
                >
                  {task.priority}
                </span>

                <span
                  className={`px-2 py-1 text-xs rounded ${statusStyle(
                    task.status
                  )}`}
                >
                  {task.status}
                </span>
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3">
              {task.status === "completed" ? (
                <div className="flex items-center gap-1 text-green-600 font-medium">
                  <CheckCircle size={18} />
                  Completed
                </div>
              ) : (
                <select
                  value={task.status}
                  onChange={(e) =>
                    updateStatus(task._id, e.target.value)
                  }
                  className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyTasks;
