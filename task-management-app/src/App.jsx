import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import Landing from "./components/Landing";
import Login from "./components/Login";
import Signup from "./components/Signup";
import AdminLayout from "./adminDashboard/AdminLayout";
import DashboardHome from "./adminDashboard/DashboardHome";
import Tasks from "./adminDashboard/Tasks";
import Users from "./adminDashboard/Users";
import UserDashboard from "./userDashboard/UserDashboard";
import MyTasks from "./userDashboard/MyTasks";
import UserLayout from "./userDashboard/UserLayout"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Admin Dashboard */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="users" element={<Users />} />
        </Route>

        {/* User Dashboard */}
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<UserDashboard />} />
          <Route path="tasks" element={<MyTasks />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
