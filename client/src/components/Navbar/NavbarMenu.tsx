import { NavLink } from "react-router-dom";
import colors from "../../config/colors";

type NavbarMenuProps = {
  to: string;
  icon: React.ReactNode;
  text: string;
  className?: string;
};

const NavbarMenu = ({ to, icon, text, className = "" }: NavbarMenuProps) => {
  return (
    <li className="w-full">
      <NavLink
        to={to}
        className={`
          flex items-center gap-3
          rounded-xl
          px-4 py-3

          border border-gray-300
          bg-white
          shadow-sm

          text-[${colors.primary}]
          transition-all duration-200

          hover:bg-gray-100
          hover:border-gray-500
          hover:shadow-md
          hover:-translate-y-0.5

          active:scale-95

          ${className}
        `}
      >
        <span>{icon}</span>
        <span className="text-[1.05em] font-bold">{text}</span>
      </NavLink>
    </li>
  );
};

export default NavbarMenu;
