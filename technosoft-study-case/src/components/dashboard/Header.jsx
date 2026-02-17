import { Search, Bell, User, Menu } from "lucide-react";

export function Header({ onMenuClick }) {
  return (
    <header className="px-9 py-3 w-full">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* Hamburger Menu */}
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors shrink-0"
          >
            <Menu className="w-5 h-5 text-gray-700" />
          </button>

          <div className="">
            <h1 className="text-base font-medium text-gray-800 block sm:hidden">
              Hi <span className="text-green-500">Alfath</span>
            </h1>

            {/* Desktop version */}
            <h1 className="text-lg sm:text-xl md:text-2xl font-medium text-gray-800 hidden sm:block md:max-w-xs">
              Hi <span className="text-green-500">Alfath</span>, apakah bisnismu
              sehat hari ini?
            </h1>
          </div>
        </div>

        {/* Bagan kanan */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Search className="w-5 h-5 text-gray-600" />
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>

            <div className="hidden sm:block">
              <div className="text-sm font-medium">Alfath</div>
              <div className="text-xs text-gray-500">Alfath Store</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
