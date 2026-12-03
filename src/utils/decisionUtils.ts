import type { Decision, DecisionOption } from "../types";

export const generateId = (): string => {
  return crypto.randomUUID();
};

export const createDecision = (title: string): Decision => {
  return {
    id: generateId(),
    title: title.trim(),
    options: [],
    selectedOptionId: null,
    createdAt: new Date().toISOString(),
  };
};

export const createOption = (text: string): DecisionOption => {
  return {
    id: generateId(),
    text: text.trim(),
  };
};

export const addOption = (
  decision: Decision,
  option: DecisionOption,
): Decision => {
  return {
    ...decision,
    options: [...decision.options, option],
  };
};

export const removeOption = (
  decision: Decision,
  optionId: string,
): Decision => {
  return {
    ...decision,
    options: decision.options.filter((option) => option.id !== optionId),
    selectedOptionId:
      decision.selectedOptionId === optionId ? null : decision.selectedOptionId,
  };
};

export const selectOption = (
  decision: Decision,
  optionId: string,
): Decision => {
  if (decision.selectedOptionId !== null) {
    return decision;
  }
  const optionExists = decision.options.some(
    (option) => option.id === optionId,
  );
  if (!optionExists) {
    return decision;
  }
  return {
    ...decision,
    selectedOptionId: optionId,
  };
};
