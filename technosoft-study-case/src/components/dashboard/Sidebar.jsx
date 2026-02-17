import { useLocation, useNavigate } from "react-router-dom";
import { menuItems } from "../../data/dummyData";
import { ChevronDown, LogOut, User } from "lucide-react";

export function Sidebar({ closeSidebar }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="h-full flex flex-col">
      <div className="md:hidden flex justify-end p-4">
        <button
          onClick={closeSidebar}
          className="text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>

      {/* Logo */}
      <div className="px-5 py-4 md:py-6">
        <img
          alt="MKASIR logo"
          className="w-auto h-auto mx-auto"
          src="/img/logo.svg"
        />
      </div>

      <div className="px-4 py-3">
        <div className="rounded-lg p-3 flex items-center justify-start gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">Outlet</p>
            <p className="text-xs text-gray-500">Alfath Store</p>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-600" />
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              location.pathname === item.path ||
              (item.path !== "/" && location.pathname.startsWith(item.path));

            return (
              <li key={item.id}>
                <button
                  onClick={() => {
                    navigate(item.path);
                    closeSidebar?.();
                  }}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    isActive
                      ? "bg-[#20945C] text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-5 h-5" />

                  <span className="text-sm">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <button className="w-full flex items-center space-x-3 px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors mt-7">
          <LogOut className="w-5 h-5" />
          <span className="text-sm">Logout</span>
        </button>
      </nav>
    </aside>
  );
}
