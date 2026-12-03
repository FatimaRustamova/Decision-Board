import { Bell, CircleHelp, Menu } from "lucide-react";
import type { HeaderProps } from "../types";

function Header({ onOpenSidebar }: HeaderProps) {
  return (
    <header className="flex h-[72px] w-full shrink-0 items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-6 lg:px-8">
      {/* Left Side */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open sidebar"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-violet-50 hover:text-violet-600 lg:hidden"
        >
          <Menu size={22} />
        </button>
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm sm:gap-3">
          <span className="hidden font-medium text-gray-400 sm:block">
            Workspace
          </span>
          <span className="hidden text-gray-300 sm:block">/</span>
          <strong className="font-semibold text-gray-800">My Decisions</strong>
        </div>
      </div>
      {/* Header Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          aria-label="Help"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-violet-50 hover:text-violet-600"
        >
          <CircleHelp size={19} />
        </button>
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-violet-50 hover:text-violet-600"
        >
          <Bell size={19} />
        </button>
        <div className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700 sm:ml-2">
          D
        </div>
      </div>
    </header>
  );
}

export default Header;
