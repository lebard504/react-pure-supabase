import { Currency } from "./TransactionType";

export type DashboardFilters = {
  from?: string | null;
  to?: string | null;
  currency?: Currency | null;
  accountId?: string | null;
  categoryId?: string | null;
};