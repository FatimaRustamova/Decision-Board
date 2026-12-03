import { useState } from "react";
import type { Decision } from "../types";
import { initialDecisions } from "../data/initialDecisions";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import WelcomeSection from "../components/WelcomeSection";
import DecisionWorkspace from "../components/DecisionWorkspace";
import DecisionModal from "../components/DecisionModal";
import useLocalStorage from "../hooks/useLocalStorage";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";

function DecisionBoard() {
  const [decisions, setDecisions] = useLocalStorage<Decision[]>(
    "decision-board",
    initialDecisions,
  );
  const [activeDecisionId, setActiveDecisionId] = useLocalStorage<
    string | null
  >("active-decision", "1");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [pendingDeleteDecisionId, setPendingDeleteDecisionId] = useState<
    string | null
  >(null);
  const [pendingDeleteOptionId, setPendingDeleteOptionId] = useState<
    string | null
  >(null);

  const activeDecision =
    decisions.find((decision) => decision.id === activeDecisionId) ?? null;

  const pendingDeleteDecision = decisions.find(
    (decision) => decision.id === pendingDeleteDecisionId,
  );

  const pendingDeleteOption = activeDecision?.options.find(
    (option) => option.id === pendingDeleteOptionId,
  );

  const handleCreateDecision = (title: string, description: string) => {
    const newDecision: Decision = {
      id: crypto.randomUUID(),
      title,
      description,
      options: [],
      selectedOptionId: null,
      createdAt: new Date().toISOString(),
    };
    setDecisions((prev) => [...prev, newDecision]);
    setActiveDecisionId(newDecision.id);
  };

  const handleDeleteDecision = (id: string) => {
    const remainingDecisions = decisions.filter(
      (decision) => decision.id !== id,
    );
    setDecisions(remainingDecisions);
    if (activeDecisionId === id) {
      setActiveDecisionId(remainingDecisions[0]?.id ?? null);
    }
  };

  const handleAddOption = (text: string) => {
    if (!activeDecision || activeDecision.selectedOptionId !== null) {
      return;
    }
    const newOption = {
      id: crypto.randomUUID(),
      text,
    };
    setDecisions((prev) =>
      prev.map((decision) =>
        decision.id === activeDecisionId
          ? {
              ...decision,
              options: [...decision.options, newOption],
            }
          : decision,
      ),
    );
  };

  const handleRemoveOption = (optionId: string) => {
    if (!activeDecision) return;
    setDecisions((prev) =>
      prev.map((decision) =>
        decision.id === activeDecisionId
          ? {
              ...decision,
              options: decision.options.filter(
                (option) => option.id !== optionId,
              ),
              selectedOptionId:
                decision.selectedOptionId === optionId
                  ? null
                  : decision.selectedOptionId,
            }
          : decision,
      ),
    );
  };

  const handleSelectOption = (optionId: string) => {
    if (!activeDecision || activeDecision.selectedOptionId !== null) {
      return;
    }
    const optionExists = activeDecision.options.some(
      (option) => option.id === optionId,
    );
    if (!optionExists) return;
    setDecisions((prev) =>
      prev.map((decision) =>
        decision.id === activeDecisionId
          ? { ...decision, selectedOptionId: optionId }
          : decision,
      ),
    );
  };

  const handleSelectDecision = (id: string) => {
    setActiveDecisionId(id);
    setIsSidebarOpen(false);
  };

  const handleOpenCreateModal = () => {
    setIsSidebarOpen(false);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!pendingDeleteDecisionId) return;
    handleDeleteDecision(pendingDeleteDecisionId);
    setPendingDeleteDecisionId(null);
  };

  const handleConfirmDeleteOption = () => {
    if (!pendingDeleteOptionId) return;
    handleRemoveOption(pendingDeleteOptionId);
    setPendingDeleteOptionId(null);
  };

  return (
    <div className="flex min-h-screen w-full bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        decisions={decisions}
        activeDecisionId={activeDecisionId}
        onSelectDecision={handleSelectDecision}
        onCreateDecision={handleOpenCreateModal}
        onDeleteDecision={(id) => setPendingDeleteDecisionId(id)}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      {/* Main Content */}
      <main className="flex min-w-0 flex-1 flex-col">
        <Header onOpenSidebar={() => setIsSidebarOpen(true)} />
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-7 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <WelcomeSection />
          <DecisionWorkspace
            decision={activeDecision}
            onAddOption={handleAddOption}
            onRemoveOption={(id) => setPendingDeleteOptionId(id)}
            onSelectOption={handleSelectOption}
          />
        </div>
      </main>
      {/* Create Decision Modal */}
      <DecisionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateDecision}
        existingTitles={decisions.map((decision) => decision.title)}
      />
      <DeleteConfirmationModal
        isOpen={Boolean(pendingDeleteDecisionId)}
        itemTitle={pendingDeleteDecision?.title ?? ""}
        itemType="decision"
        onClose={() => setPendingDeleteDecisionId(null)}
        onConfirm={handleConfirmDelete}
      />
      <DeleteConfirmationModal
        isOpen={Boolean(pendingDeleteOptionId)}
        itemTitle={pendingDeleteOption?.text ?? ""}
        itemType="option"
        onClose={() => setPendingDeleteOptionId(null)}
        onConfirm={handleConfirmDeleteOption}
      />
    </div>
  );
}

export default DecisionBoard;
