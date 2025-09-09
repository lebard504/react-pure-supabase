import { createContext } from "react";
import type { TransactionView, TransactionInput } from "@/types";

export type TransactionsCtx = {
  data: TransactionView[];
  refetch: () => void;

  modalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;

  editing: TransactionView | null;
  setEditing: (t: TransactionView | null) => void;

  submitTransaction: (values: TransactionInput, editingId?: string) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;

  // nuevo
  accountOptions: Record<string, string>;
  categoryOptions: Record<string, string>;
  categoryKindById: Map<string, "income"|"expense"|"transfer">;
  accountCurrencyById: Map<string, "HNL"|"USD">;
};

export const TransactionsContext = createContext<TransactionsCtx>({
  data: [],
  refetch: () => {},
  modalOpen: false,
  openModal: () => {},
  closeModal: () => {},
  editing: null,
  setEditing: () => {},
  submitTransaction: async () => {},
  deleteTransaction: async () => {},
  accountOptions: {},
  categoryOptions: {},
  categoryKindById: new Map(),
  accountCurrencyById: new Map(),
});