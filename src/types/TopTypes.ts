import { Currency } from "./TransactionType";

export type TopMode = "categories" | "accounts";
export type TopKind = "income" | "expense" | "transfer";
export type TopRow = { name: string; value: number; currency?: Currency };