import { createContext } from "react";
import type { Currency, TransactionView } from "@/types";

export type MiniOpt = { id: string; name: string };

export type DashboardFilters = {
  from?: string | null;
  to?: string | null;
  currency?: Currency | null;
  accountId?: string | null;
  categoryId?: string | null;
};

export type DashboardCtx = {
  filters: DashboardFilters;
  setFrom: (v: string | null) => void;
  setTo: (v: string | null) => void;
  setCurrency: (v: Currency | null) => void;
  setAccountId: (v: string | null) => void;
  setCategoryId: (v: string | null) => void;
  clearFilters: () => void;
  accountsMini: MiniOpt[];
  categoriesMini: MiniOpt[];
  currency: Currency;
  tx: TransactionView[];
  incomeExpense: { date: string; income: number; expense: number }[];
  categoryBreakdown: { name: string; value: number }[];
  netTrend: { date: string; balance: number }[];
  topCategories: { name: string; value: number }[];
  topAccounts: { name: string; value: number }[];
  lastMovements: TransactionView[];
  isLoading: boolean;
  isError: boolean;
  error: unknown;
};

export const DashboardContext = createContext<DashboardCtx>({
  filters: {},
  setFrom: () => {},
  setTo: () => {},
  setCurrency: () => {},
  setAccountId: () => {},
  setCategoryId: () => {},
  clearFilters: () => {},
  accountsMini: [],
  categoriesMini: [],
  currency: "HNL",
  tx: [],
  incomeExpense: [],
  categoryBreakdown: [],
  netTrend: [],
  topCategories: [],
  topAccounts: [],
  lastMovements: [],
  isLoading: false,
  isError: false,
  error: null,
});