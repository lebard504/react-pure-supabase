export type CategoryKind = "income" | "expense";

export interface Category {
  id: string;
  name: string;
  kind: CategoryKind;
  color?: string | null;
  created_at: string;
}

export interface CategoryInput {
  name: string;
  kind: CategoryKind;
  color?: string | null;
}