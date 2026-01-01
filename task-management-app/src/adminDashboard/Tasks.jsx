import { useEffect, useState } from "react";
import {
  Plus,
  Eye,
  Edit,
  Trash2,
  Clock,
  CheckCircle,
  X,
  User,
  Calendar
} from "lucide-react";
import api from "../api/axios";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [modalType, setModalType] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "low",
    assignedTo: "",
    status: "pending"
  });

  /* ================= FETCH ================= */
  const fetchTasks = async () => {
    const res = await api.get("/admin/getalltasks");
    setTasks(res.data.tasks || []);
  };

  const fetchUsers = async () => {
    const res = await api.get("/user/getallusers");
    setUsers(res.data.users || []);
  };

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, []);

  /* ================= MODAL HANDLERS ================= */
  const openCreate = () => {
    setForm({
      title: "",
      description: "",
      dueDate: "",
      priority: "low",
      assignedTo: "",
      status: "pending"
    });
    setModalType("create");
  };

  const openView = (task) => {
    setSelectedTask(task);
    setModalType("view");
  };

  const openEdit = (task) => {
    setSelectedTask(task);
    setForm({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate?.slice(0, 10),
      priority: task.priority,
      assignedTo: task.assignedTo?._id || "",
      status: task.status
    });
    setModalType("edit");
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedTask(null);
  };

  /* ================= CRUD ================= */
  const handleCreate = async () => {
    await api.post("/admin/create-tasks", form);
    closeModal();
    fetchTasks();
  };

  const handleUpdate = async () => {
    await api.put(`/admin/update-tasks/${selectedTask._id}`, form);
    closeModal();
    fetchTasks();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    await api.delete(`/admin/delete-tasks/${id}`);
    fetchTasks();
  };

  /* ================= UI HELPERS ================= */
  const priorityBadge = (p) => {
    if (p === "high") return "bg-red-100 text-red-700";
    if (p === "medium") return "bg-yellow-100 text-yellow-700";
    return "bg-green-100 text-green-700";
  };

  const statusBadge = (s) => {
    if (s === "completed") return "bg-green-100 text-green-700";
    if (s === "in-progress") return "bg-blue-100 text-blue-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Task Management</h2>
          <p className="text-gray-500">
            Create, assign and manage all tasks
          </p>
        </div>

        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg shadow"
        >
          <Plus size={18} />
          Create Task
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 border-b">
            <tr className="text-left text-gray-600">
              <th className="p-4">Task</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Assigned</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr
                key={task._id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-4">
                  <div>
                    <p className="font-medium text-gray-800">
                      {task.title}
                    </p>
                    <p className="text-xs text-gray-500 line-clamp-1">
                      {task.description}
                    </p>
                  </div>
                </td>

                <td>
                  <span
                    className={`px-2 py-1 rounded text-xs ${priorityBadge(
                      task.priority
                    )}`}
                  >
                    {task.priority}
                  </span>
                </td>

                <td>
                  <span
                    className={`px-2 py-1 rounded text-xs flex items-center gap-1 w-fit ${statusBadge(
                      task.status
                    )}`}
                  >
                    {task.status === "completed" && <CheckCircle size={12} />}
                    {task.status === "pending" && <Clock size={12} />}
                    {task.status}
                  </span>
                </td>

                <td className="text-gray-700">
                  {task.assignedTo?.username || "-"}
                </td>

                <td className="flex justify-center gap-3 py-3">
                  <button
                    onClick={() => openView(task)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Eye size={18} />
                  </button>

                  <button
                    onClick={() => openEdit(task)}
                    className="text-indigo-600 hover:text-indigo-800"
                  >
                    <Edit size={18} />
                  </button>

                  <button
                    onClick={() => handleDelete(task._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= MODAL ================= */}
      {modalType && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-3">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-lg p-6 relative animate-fadeIn">

            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
            >
              <X />
            </button>

            {/* VIEW */}
            {modalType === "view" && selectedTask && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold">
                  {selectedTask.title}
                </h2>

                <p className="text-gray-600">
                  {selectedTask.description}
                </p>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Status:</span>{" "}
                    {selectedTask.status}
                  </div>
                  <div>
                    <span className="font-medium">Priority:</span>{" "}
                    {selectedTask.priority}
                  </div>
                  <div>
                    <span className="font-medium">Assigned:</span>{" "}
                    {selectedTask.assignedTo?.username}
                  </div>
                  <div>
                    <span className="font-medium">Due:</span>{" "}
                    {new Date(selectedTask.dueDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            )}

            {/* CREATE / EDIT */}
            {(modalType === "create" || modalType === "edit") && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold">
                  {modalType === "create" ? "Create Task" : "Edit Task"}
                </h2>

                <input
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                  placeholder="Title"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />

                <textarea
                  rows="3"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="date"
                    className="border rounded-lg px-3 py-2"
                    value={form.dueDate}
                    onChange={(e) =>
                      setForm({ ...form, dueDate: e.target.value })
                    }
                  />

                  <select
                    className="border rounded-lg px-3 py-2"
                    value={form.priority}
                    onChange={(e) =>
                      setForm({ ...form, priority: e.target.value })
                    }
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <select
                  className="border rounded-lg px-3 py-2"
                  value={form.assignedTo}
                  onChange={(e) =>
                    setForm({ ...form, assignedTo: e.target.value })
                  }
                >
                  <option value="">Assign User</option>
                  {users.map((u) => (
                    <option key={u._id} value={u._id}>
                      {u.username}
                    </option>
                  ))}
                </select>

                {modalType === "edit" && (
                  <select
                    className="border rounded-lg px-3 py-2"
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                )}

                <button
                  onClick={modalType === "create" ? handleCreate : handleUpdate}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg"
                >
                  {modalType === "create" ? "Create Task" : "Update Task"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
