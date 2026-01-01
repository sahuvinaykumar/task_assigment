import { Outlet } from "react-router-dom";
import UserSidebar from "./UserSidebar";
import UserHeader from "./UserHeader";

const UserLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <UserSidebar />

      <div className="flex flex-col flex-1">
        <UserHeader />

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
