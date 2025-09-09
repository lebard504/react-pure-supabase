export type Currency = "HNL" | "USD";
export type TxKind = "income" | "expense" | "transfer";

export type TransactionRow = {
  id: string;
  user_id: string;
  account_id: string | null;
  category_id: string | null;
  description: string;
  amount: number;
  currency: Currency;
  type: TxKind;
  occurred_at: string;
  created_at: string;
};

export type TransactionView = {
  id: string;
  description: string;
  amount: number;
  currency: Currency;
  kind: TxKind;
  occurred_at: string;
  created_at: string;
  account: { id: string; name: string } | null;
  category: { id: string; name: string; color?: string | null } | null;
};

export type TransactionInput = {
  description: string;
  amount: number;
  currency: Currency;
  kind: TxKind;
  account_id: string | null;
  category_id: string | null;
  occurred_at?: string;
};