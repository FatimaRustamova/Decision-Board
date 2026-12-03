import { AlertTriangle, X } from "lucide-react";
import type { DeleteConfirmationModalProps } from "../types";

function DeleteConfirmationModal({
  isOpen,
  itemTitle,
  itemType,
  onClose,
  onConfirm,
}: DeleteConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4 py-6 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50">
          <AlertTriangle size={24} className="text-red-600" />
        </div>
        <div className="mb-7">
          <h2 className="mb-2 text-xl font-semibold text-gray-900">
            Delete {itemType}?
          </h2>
          <p className="text-sm leading-6 text-gray-500">
            Are you sure you want to delete{" "}
            <span className="font-medium text-gray-800">"{itemTitle}"</span>?
            This action cannot be undone.
          </p>
        </div>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="cursor-pointer rounded-xl bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmationModal;
