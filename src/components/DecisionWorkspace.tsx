import { useState } from "react";
import type { ComponentProps } from "react";
import { MoreHorizontal, Plus, Sparkles, Trophy, Trash2 } from "lucide-react";
import type { DecisionWorkspaceProps } from "../types";

function DecisionWorkspace({
  decision,
  onAddOption,
  onRemoveOption,
  onSelectOption,
}: DecisionWorkspaceProps) {
  const [optionInput, setOptionInput] = useState("");
  const [optionError, setOptionError] = useState("");

  if (!decision) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-5 py-12 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-500">
          <Sparkles size={35} />
        </div>
        <h3 className="text-lg font-semibold text-gray-800">
          No decision selected
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
          Choose an existing decision or create a new one.
        </p>
      </div>
    );
  }

  const selectedOption = decision.options.find(
    (option) => option.id === decision.selectedOptionId,
  );

  // Add Option
  const handleSubmit: NonNullable<ComponentProps<"form">["onSubmit"]> = (
    event,
  ) => {
    event.preventDefault();
    const trimmedOption = optionInput.trim();
    if (!trimmedOption) {
      setOptionError("Please enter an option.");
      return;
    }
    const isDuplicate = decision.options.some(
      (option) =>
        option.text.trim().toLowerCase() === trimmedOption.toLowerCase(),
    );
    if (isDuplicate) {
      setOptionError("This option already exists.");
      return;
    }
    onAddOption(trimmedOption);
    setOptionInput("");
    setOptionError("");
  };

  // Choose Randomly
  const handleChooseRandomly = () => {
    if (decision.selectedOptionId || decision.options.length === 0) {
      return;
    }
    const randomIndex = Math.floor(Math.random() * decision.options.length);
    onSelectOption(decision.options[randomIndex].id);
  };

  return (
    <section className="space-y-7 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7 lg:p-8">
      {/* Workspace Heading */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <span className="mb-2 block text-[11px] font-bold tracking-[0.16em] text-violet-600">
            DECISION WORKSPACE
          </span>
          <h2 className="break-words text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
            {decision.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Choose one option that feels right for you.
          </p>
        </div>
        <button
          type="button"
          aria-label="More options"
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
        >
          <MoreHorizontal size={22} />
        </button>
      </div>
      {/* Options Header */}
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3">
        <h3 className="text-base font-semibold text-gray-800">Your options</h3>
        <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600">
          {decision.options.length} options
        </span>
      </div>
      {/* Options Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {decision.options.map((option, index) => {
          const isSelected = decision.selectedOptionId === option.id;
          return (
            <div
              key={option.id}
              className={`group flex min-w-0 items-center justify-between gap-2 rounded-xl border p-4 transition-all duration-200 ${
                isSelected
                  ? "border-violet-300 bg-violet-50 shadow-sm shadow-violet-100"
                  : "border-gray-200 bg-white hover:border-violet-200 hover:bg-violet-50/40"
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectOption(option.id)}
                disabled={decision.selectedOptionId !== null}
                className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left disabled:cursor-not-allowed disabled:opacity-80"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    isSelected
                      ? "bg-violet-600 text-white"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={`min-w-0 flex-1 break-words text-sm font-medium ${
                    isSelected ? "text-violet-700" : "text-gray-700"
                  }`}
                >
                  {option.text}
                </span>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                    isSelected
                      ? "border-violet-600 bg-violet-600 text-white"
                      : "border-gray-300 text-transparent"
                  }`}
                >
                  {isSelected ? "✓" : ""}
                </span>
              </button>
              {/* Delete Option */}
              <button
                type="button"
                onClick={() => onRemoveOption(option.id)}
                aria-label={`Delete ${option.text}`}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-400 opacity-100 transition-colors hover:bg-red-50 hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
              >
                <Trash2 size={15} />
              </button>
            </div>
          );
        })}
        {/* Add Option Form */}
        {!decision.selectedOptionId && (
          <form
            onSubmit={handleSubmit}
            className="flex min-w-0 flex-col rounded-xl border border-dashed border-violet-200 bg-violet-50/40 p-2 transition-colors focus-within:border-violet-400 focus-within:bg-violet-50"
          >
            <div className="flex min-w-0 items-center gap-2">
              <input
                type="text"
                placeholder="Add an option..."
                value={optionInput}
                onChange={(event) => {
                  setOptionInput(event.target.value);
                  setOptionError("");
                }}
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-gray-700 outline-none placeholder:text-gray-400"
              />
              <button
                type="submit"
                disabled={!optionInput.trim()}
                aria-label="Add option"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-violet-600 text-white transition-colors hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                <Plus size={19} />
              </button>
            </div>
            {optionError && (
              <p className="px-2 pb-1 pt-2 text-xs font-medium text-red-500">
                {optionError}
              </p>
            )}
          </form>
        )}
      </div>
      {/* Decision Action Area */}
      <div className="border-t border-gray-100 pt-6">
        {selectedOption ? (
          /* Result Card */
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
              <Trophy size={25} />
            </div>
            <div className="min-w-0">
              <span className="mb-1 block text-[11px] font-bold tracking-[0.16em] text-emerald-600">
                YOUR DECISION
              </span>
              <h3 className="break-words text-lg font-bold text-gray-900">
                {selectedOption.text}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Your choice has been made!
              </p>
            </div>
          </div>
        ) : (
          /* Random Choice Card */
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-gray-50 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h3 className="text-base font-semibold text-gray-800">
                Can't decide?
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Let us help you make the choice.
              </p>
            </div>
            <button
              type="button"
              onClick={handleChooseRandomly}
              disabled={decision.options.length === 0}
              className="flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition-all hover:bg-violet-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none sm:w-auto"
            >
              <Sparkles size={17} />
              Choose for me
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default DecisionWorkspace;
