import { NavLink } from "react-router-dom";

const UserSidebar = () => {
  const base =
    "block px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-100";
  const active =
    "block px-4 py-2 rounded-lg bg-blue-600 text-white";

  return (
    <aside className="w-64 bg-white shadow-md p-4 hidden md:block">
      <h2 className="text-xl font-bold text-blue-600 mb-6">
        User Panel
      </h2>

      <nav className="space-y-2">
        <NavLink to="/user" end className={({ isActive }) => isActive ? active : base}>
          Dashboard
        </NavLink>

        <NavLink to="/user/tasks" className={({ isActive }) => isActive ? active : base}>
          My Tasks
        </NavLink>
      </nav>
    </aside>
  );
};

export default UserSidebar;
