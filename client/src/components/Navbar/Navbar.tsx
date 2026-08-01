import { House, File } from "lucide-react";

import NavbarMenu from "./NavbarMenu";
import colors from "../../config/colors";

const Navbar = () => {
  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <aside
      className="flex flex-col shadow-lg w-64"
      style={{ backgroundColor: colors.grey }}
    >
      {/* Logo */}
      <div
        className="flex h-[15%] items-center justify-center border border-r-0 border-b-[8px] p-6"
        style={{ borderColor: colors.primary }}
      >
        <h1
          className="text-2xl font-extrabold"
          style={{ color: colors.primary }}
        >
          Document System
        </h1>
      </div>

      {/* Navigation */}
      <ul className="menu flex-1 w-full gap-2 p-4">
        <NavbarMenu
          to="/"
          className="active"
          text="HOME"
          icon={<House size="2em" strokeWidth={3} />}
        />

        <NavbarMenu
          to="/create"
          text="CREATE DOCUMENT"
          icon={<File size="2em" strokeWidth={3} />}
        />
      </ul>

      {/* Logout */}
      <div className="border-t p-4">
        <button
          onClick={handleLogout}
          className="btn btn-error w-full border border-gray-300 font-bold shadow-sm transition-all hover:-translate-y-0.5 hover:border-gray-500 hover:bg-red-700 hover:shadow-md"
          style={{ color: colors.white }}
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Navbar;
