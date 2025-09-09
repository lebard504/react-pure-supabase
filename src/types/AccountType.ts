export type AccountType = "bank" | "cash" | "card";

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  currency: string;
  initial_balance: number;
  created_at: string;
}

export interface AccountInput {
  name: string;
  type: AccountType;
  currency: string;
  initial_balance: number;
}