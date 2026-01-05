import { User, LogOut } from "lucide-react";
import type  { HeaderProps } from "../../types/employee.types";

const Header = ({ onLogout }: HeaderProps) => {
  return (
    <header className="bg-white shadow-md print:shadow-none">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <User className="text-indigo-600" size={32} />
          <h1 className="text-2xl font-bold text-gray-800">
            Employee Management
          </h1>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition print:hidden"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
