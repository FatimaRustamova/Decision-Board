export interface DecisionOption {
  id: string;
  text: string;
}

export interface Decision {
  id: string;
  title: string;
  description?: string;
  options: DecisionOption[];
  selectedOptionId: string | null;
  createdAt: string;
}

export interface SidebarProps {
  decisions: Decision[];
  activeDecisionId: string | null;
  onSelectDecision: (id: string) => void;
  onCreateDecision: () => void;
  onDeleteDecision: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export interface DecisionWorkspaceProps {
  decision: Decision | null;
  onAddOption: (text: string) => void;
  onRemoveOption: (id: string) => void;
  onSelectOption: (id: string) => void;
}

export interface DecisionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string, description: string) => void;
  existingTitles: string[];
}

export interface DeleteConfirmationModalProps {
  isOpen: boolean;
  itemTitle: string;
  itemType: "decision" | "option";
  onClose: () => void;
  onConfirm: () => void;
}

export interface HeaderProps {
  onOpenSidebar: () => void;
}