import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";

const AppLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#FFFFFF]">
      <Navbar />

      <main className="flex-1 px-8 py-4 min-w-[800px]">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
