import { createContext } from "react";
import type { Account, AccountInput } from "@/types";

export type AccountsCtx = {
  data: Account[];
  refetch: () => void;

  modalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;

  editing: Account | null;
  setEditing: (a: Account | null) => void;

  submitAccount: (values: AccountInput, editingId?: string) => Promise<void>;
  deleteAccount: (id: string) => Promise<void>;
};

export const AccountsContext = createContext<AccountsCtx>({
  data: [],
  refetch: () => {},
  modalOpen: false,
  openModal: () => {},
  closeModal: () => {},
  editing: null,
  setEditing: () => {},
  submitAccount: async () => {},
  deleteAccount: async () => {},
});