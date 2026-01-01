import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkClass =
    "block px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-100";

  const activeClass =
    "block px-4 py-2 rounded-lg bg-blue-600 text-white";

  return (
    <aside className="w-64 bg-white shadow-md p-4 hidden md:block">
      <h2 className="text-xl font-bold text-blue-600 mb-6">
        Admin Panel
      </h2>

      <nav className="space-y-2">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) => (isActive ? activeClass : linkClass)}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/tasks"
          className={({ isActive }) => (isActive ? activeClass : linkClass)}
        >
          Tasks
        </NavLink>

        <NavLink
          to="/admin/users"
          className={({ isActive }) => (isActive ? activeClass : linkClass)}
        >
          Users
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
