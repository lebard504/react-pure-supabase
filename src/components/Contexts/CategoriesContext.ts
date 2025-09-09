import { createContext } from "react";
import type { Category, CategoryInput } from "@/types";

export type CategoriesCtx = {
  data: Category[];
  refetch: () => void;

  modalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;

  editing: Category | null;
  setEditing: (c: Category | null) => void;

  submitCategory: (values: CategoryInput, editingId?: string) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;

  isBusy?: boolean;
};

export const CategoriesContext = createContext<CategoriesCtx>({
  data: [],
  refetch: () => {},
  modalOpen: false,
  openModal: () => {},
  closeModal: () => {},
  editing: null,
  setEditing: () => {},
  submitCategory: async () => {},
  deleteCategory: async () => {},
  isBusy: false,
});