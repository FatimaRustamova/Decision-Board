import { Plus, LayoutDashboard, Trash2, GitBranch, X } from "lucide-react";
import type { SidebarProps } from "../types";

function Sidebar({
  decisions,
  activeDecisionId,
  onSelectDecision,
  onCreateDecision,
  onDeleteDecision,
  isOpen,
  onClose,
}: SidebarProps) {
  const handleSelectDecision = (id: string) => {
    onSelectDecision(id);
    onClose();
  };

  const handleCreateDecision = () => {
    onCreateDecision();
    onClose();
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 cursor-pointer bg-gray-900/40 backdrop-blur-sm lg:hidden"
        />
      )}
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-70 shrink-0 flex-col border-r border-gray-100 bg-white px-5 py-6 transition-transform duration-300 ease-in-out lg:sticky lg:top-0 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="mb-9 flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-md shadow-violet-200">
              <GitBranch size={22} />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">
              Decide<span className="text-violet-600">.</span>
            </span>
          </div>
          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>
        {/* Create Decision Button */}
        <button
          onClick={handleCreateDecision}
          className="mb-9 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition-all duration-200 hover:bg-violet-700 hover:shadow-lg active:scale-[0.98]"
        >
          <Plus size={19} />
          <span>New Decision</span>
        </button>
        {/* Decisions Section */}
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="mb-4 flex items-center justify-between px-2">
            <span className="text-xs font-bold tracking-wider text-gray-400">
              MY DECISIONS
            </span>
            <span className="rounded-md bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-500">
              {decisions.length}
            </span>
          </div>
          <div className="flex flex-col gap-2 overflow-y-auto">
            {decisions.map((decision) => {
              const isActive = decision.id === activeDecisionId;
              return (
                <div
                  key={decision.id}
                  className={`group flex items-center justify-between gap-2 rounded-xl px-3 py-3 transition-all duration-200 ${
                    isActive
                      ? "bg-violet-50 text-violet-700"
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <button
                    onClick={() => handleSelectDecision(decision.id)}
                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
                  >
                    <LayoutDashboard
                      size={17}
                      className={`shrink-0 ${
                        isActive ? "text-violet-600" : "text-gray-400"
                      }`}
                    />
                    <span className="truncate text-sm font-medium">
                      {decision.title}
                    </span>
                  </button>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="text-xs text-gray-400">
                      {decision.options.length}
                    </span>
                    <button
                      onClick={() => onDeleteDecision(decision.id)}
                      aria-label={`Delete ${decision.title}`}
                      className="cursor-pointer rounded-md p-1 text-gray-400 opacity-100 transition-all hover:bg-red-50 hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
            {decisions.length === 0 && (
              <p className="px-2 py-4 text-center text-sm text-gray-400">
                No decisions yet
              </p>
            )}
          </div>
        </div>
        {/* Sidebar Footer */}
        <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
            D
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-gray-800">
              Decision Board
            </span>
            <small className="text-xs text-gray-400">Make better choices</small>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
