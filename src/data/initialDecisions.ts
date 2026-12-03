import type { Decision } from "../types";

export const initialDecisions: Decision[] = [
  {
    id: "1",
    title: "Where should I study?",
    description: "Find the best place to focus on my studies.",
    options: [
      { id: "1-1", text: "Library" },
      { id: "1-2", text: "Home" },
      { id: "1-3", text: "Cafe" },
    ],
    selectedOptionId: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Which laptop should I buy?",
    description: "Choose a laptop for development and everyday work.",
    options: [
      { id: "2-1", text: "MacBook Air" },
      { id: "2-2", text: "Dell XPS" },
      { id: "2-3", text: "Lenovo ThinkPad" },
    ],
    selectedOptionId: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "What should I learn today?",
    description: "Decide which technology to focus on.",
    options: [
      { id: "3-1", text: "React" },
      { id: "3-2", text: "TypeScript" },
      { id: "3-3", text: "JavaScript" },
    ],
    selectedOptionId: null,
    createdAt: new Date().toISOString(),
  },
];
