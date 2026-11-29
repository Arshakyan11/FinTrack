import type { LucideIcon } from "lucide-react";

export type FAQCategory =
  | "account"
  | "transactions"
  | "budgets"
  | "reports"
  | "security"
  | "general";

export type FAQFilter = FAQCategory | "all";

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: FAQCategory;
  icon: LucideIcon;
}

// export interface FAQLabel {
//   id: string;
//   label: string;
//   icon: LucideIcon;
//   count: number;
// }
