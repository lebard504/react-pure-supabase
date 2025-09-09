import { useMemo } from "react";
import { useApiQuery } from "@/hooks/useApi";
import type {
  Currency,
  TxKind,
  TransactionView,
  SupabaseFilter,
  DashboardFilters,
  TopMode,
  TopKind,
} from "@/types";
import { useIncomeExpenseSeriesView } from "./useIncomeExpenseSeriesView";
import { useCategoryBreakdownView } from "./useCategoryBreakdownView";
import { useNetBalanceTrendView } from "./useNetBalanceTrendView";
import { useTopBreakdownView } from "./useTopBreakdownView";

const EXPENSE = "expense";


// Helpers & sub-hooks
function buildTxFilters(f: DashboardFilters): SupabaseFilter[] {
  const out: SupabaseFilter[] = [];

  if (f.currency) out.push({ column: "currency", op: "eq", value: f.currency });
  if (f.accountId) out.push({ column: "account_id", op: "eq", value: f.accountId });
  if (f.categoryId) out.push({ column: "category_id", op: "eq", value: f.categoryId });
  if (f.from) out.push({ column: "occurred_at", op: "gte", value: f.from });
  if (f.to)   out.push({ column: "occurred_at", op: "lte", value: f.to + "T23:59:59.999Z" });

  return out;
}

// Map a database row to TransactionView
function mapRowToView(row: any): TransactionView {
  const kind: TxKind = (row.kind ?? row.type) as TxKind;

  return {
    id: row.id,
    description: row.description,
    amount: Number(row.amount),
    currency: row.currency as Currency,
    kind,
    occurred_at: row.occurred_at,
    created_at: row.created_at,
    account: row.account ? { id: row.account.id, name: row.account.name } : null,
    category: row.category
      ? { id: row.category.id, name: row.category.name, color: row.category.color ?? null }
      : null,
  };
}

// Fetch transactions with applied filters
function useTransactionsForDashboard(filters: DashboardFilters) {
  const supaFilters = buildTxFilters(filters);

  const { data, isLoading, isError, error } = useApiQuery<any[]>(
    ["dashboard", "transactions", filters],
    {
      strategy: "supabase",
      supabase: {
        table: "transactions",
        operation: "select",
        select:
          "id, description, amount, currency, kind:type, occurred_at, created_at, account:accounts!transactions_account_id_fkey(id,name), category:categories!transactions_category_id_fkey(id,name,color)",
        filters: supaFilters,
        debug: false,
      },
    }
  );

  const mapped = useMemo<TransactionView[]>(
    () => (data ?? []).map(mapRowToView),
    [data]
  );

  return { data: mapped, isLoading, isError, error };
}


function useIncomeExpenseSeries(
  txOrFilters: TransactionView[] | DashboardFilters
) {
  if (Array.isArray(txOrFilters)) {
    const tx = txOrFilters;
    const byDate = new Map<string, { income: number; expense: number }>();

    for (const t of tx) {
      if (t.kind === "transfer") continue;
      const day = (t.occurred_at ?? t.created_at).slice(0, 10);
      const bucket = byDate.get(day) ?? { income: 0, expense: 0 };
      if (t.kind === "income") bucket.income += t.amount;
      else if (t.kind === EXPENSE) bucket.expense += Math.abs(t.amount);
      byDate.set(day, bucket);
    }

    return Array.from(byDate.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, v]) => ({ date, income: v.income, expense: v.expense }));
  }

  const filters = txOrFilters as DashboardFilters;
  return useIncomeExpenseSeriesView(filters);
}

// Expense breakdown by category
function useCategoryBreakdown(txOrFilters: TransactionView[] | DashboardFilters) {
  if (Array.isArray(txOrFilters)) {
    const tx = txOrFilters;
    const sums = new Map<string, { total: number; color?: string }>();

    for (const t of tx) {
      if (!t.category || t.kind !== "expense") continue;
      const key = `${t.category.id}::${t.category.name}`;
      const prev = sums.get(key) ?? { total: 0, color: t.category.color ?? undefined };
      sums.set(key, {
        total: prev.total + Math.abs(t.amount),
        color: prev.color ?? t.category.color ?? undefined,
      });
    }

    return Array.from(sums.entries())
      .map(([key, v]) => {
        const [, name] = key.split("::");
        return { name, value: v.total, color: v.color };
      })
      .sort((a, b) => b.value - a.value);
  }

  return useCategoryBreakdownView(txOrFilters);
}

// Net balance trend over time
function useNetBalanceTrend(
  txOrFilters: TransactionView[] | DashboardFilters
) {
  if (Array.isArray(txOrFilters)) {
    const tx = [...txOrFilters].sort((a, b) =>
      (a.occurred_at ?? a.created_at).localeCompare(b.occurred_at ?? b.created_at)
    );
    let acc = 0;
    return tx.map((t) => {
      if (t.kind === "income") acc += t.amount;
      else if (t.kind === "expense") acc -= Math.abs(t.amount);
      return { date: (t.occurred_at ?? t.created_at).slice(0, 10), balance: acc };
    });
  }
  return useNetBalanceTrendView(txOrFilters);
}

// Top N breakdown by categories or accounts
function useTopBreakdown(
  txOrFilters: TransactionView[] | DashboardFilters,
  mode: TopMode = "categories",
  kind: Exclude<TopKind, "transfer"> = "expense",
  topN = 5
) {
  if (Array.isArray(txOrFilters)) {
    const tx = txOrFilters;
    const sums = new Map<string, number>();
    for (const t of tx) {
      if (t.kind !== kind) continue;
      const key =
        mode === "categories"
          ? (t.category ? `${t.category.id}::${t.category.name}` : "null::Sin categoría")
          : (t.account ? `${t.account.id}::${t.account.name}` : "null::Sin cuenta");
      sums.set(key, (sums.get(key) ?? 0) + Math.abs(t.amount));
    }
    return Array.from(sums.entries())
      .map(([key, value]) => ({ name: key.split("::")[1], value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, topN);
  }
  return useTopBreakdownView(txOrFilters, mode, kind, topN);
}

// Last N movements
function useLastMovements(tx: TransactionView[], limit = 5) {
  return [...tx]
    .sort((a, b) =>
      (b.occurred_at ?? b.created_at).localeCompare(a.occurred_at ?? a.created_at)
    )
    .slice(0, limit);
}


// Main hook to be used in the dashboard
export function useDashboardData(filters: DashboardFilters) {
  const { data: tx, isLoading, isError, error } = useTransactionsForDashboard(filters);

  const incomeExpense = useMemo(() => useIncomeExpenseSeries(tx), [tx]);
  const categoryBreakdown = useMemo(() => useCategoryBreakdown(tx), [tx]);
  const netTrend = useMemo(() => useNetBalanceTrend(tx), [tx]);
  const topCategories = useMemo(() => useTopBreakdown(tx, "categories", EXPENSE, 5), [tx]);
  const topAccounts = useMemo(() => useTopBreakdown(tx, "accounts", EXPENSE, 5), [tx]);
  const lastMovements = useMemo(() => useLastMovements(tx, 5), [tx]);

  return {
    isLoading,
    isError,
    error,
    tx,                 // TransactionView[] ya con `kind`
    incomeExpense,      // [{ date, income, expense }]
    categoryBreakdown,  // [{ name, value }]
    netTrend,           // [{ date, balance }]
    topCategories,      // [{ name, value }]
    topAccounts,        // [{ name, value }]
    lastMovements,      // TransactionView[]
  };
}