import { useState } from "react";
import type { ComponentProps } from "react";
import { X, Sparkles } from "lucide-react";
import type { DecisionModalProps } from "../types";

function DecisionModal({
  isOpen,
  onClose,
  onSubmit,
  existingTitles,
}: DecisionModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleClose = () => {
    setTitle("");
    setDescription("");
    setError("");
    onClose();
  };

  if (!isOpen) return null;

  const handleSubmit: NonNullable<ComponentProps<"form">["onSubmit"]> = (
    event,
  ) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Please enter a decision title.");
      return;
    }
    const isDuplicate = existingTitles.some(
      (existingTitle) =>
        existingTitle.trim().toLowerCase() === trimmedTitle.toLowerCase(),
    );
    if (isDuplicate) {
      setError("A decision with this title already exists.");
      return;
    }
    onSubmit(trimmedTitle, description.trim());
    handleClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-gray-900/50 p-4 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      {/* Modal Container */}
      <div
        className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl shadow-gray-900/20"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 pt-6 sm:px-8 sm:pt-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
            <Sparkles size={21} />
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>
        {/* Modal Content */}
        <div className="px-6 pb-6 pt-5 sm:px-8 sm:pb-8">
          <h2
            id="modal-title"
            className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl"
          >
            Create a new decision
          </h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Give your decision a name and start exploring your options.
          </p>
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            {/* Decision Title */}
            <div>
              <label
                htmlFor="decision-title"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Decision title <span className="text-red-500">*</span>
              </label>
              <input
                id="decision-title"
                type="text"
                placeholder="e.g. Where should I travel?"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  setError("");
                }}
                maxLength={80}
                autoFocus
                className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:ring-2 ${
                  error
                    ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                    : "border-gray-200 focus:border-violet-400 focus:ring-violet-100"
                }`}
              />
              <div className="mt-2 flex items-center justify-between gap-3 text-xs">
                {error ? (
                  <span className="text-red-500">{error}</span>
                ) : (
                  <span className="text-gray-400">
                    Give your decision a clear title.
                  </span>
                )}
                <span className="shrink-0 text-gray-400">
                  {title.length}/80
                </span>
              </div>
            </div>
            {/* Description */}
            <div>
              <label
                htmlFor="decision-description"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Description{" "}
                <span className="font-normal text-gray-400">(Optional)</span>
              </label>
              <textarea
                id="decision-description"
                placeholder="Add a little context about your decision..."
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={200}
                rows={3}
                className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm leading-6 text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
              />
              <div className="mt-2 flex items-center justify-between gap-3 text-xs text-gray-400">
                <span>Help yourself understand the decision better.</span>
                <span className="shrink-0">{description.length}/200</span>
              </div>
            </div>
            {/* Modal Actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleClose}
                className="w-full cursor-pointer rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50 sm:w-auto"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition-all hover:bg-violet-700 active:scale-[0.98] sm:w-auto"
              >
                <Sparkles size={16} />
                Create Decision
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default DecisionModal;
