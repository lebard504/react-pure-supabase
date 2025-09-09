import { useMemo } from "react";
import { useApiQuery } from "@/hooks/useApi";
import type { Currency, DashboardFilters, IncomeExpenseRow, SupabaseFilter } from "@/types";

function buildViewFilters(f: DashboardFilters): SupabaseFilter[] {
  const out: SupabaseFilter[] = [];
  if (f.currency)   out.push({ column: "currency", op: "eq", value: f.currency });
  if (f.accountId)  out.push({ column: "account_id", op: "eq", value: f.accountId });
  if (f.categoryId) out.push({ column: "category_id", op: "eq", value: f.categoryId });
  if (f.from)       out.push({ column: "date", op: "gte", value: f.from });
  if (f.to)         out.push({ column: "date", op: "lte", value: f.to });
  return out;
}

export function useIncomeExpenseSeriesView(filters: DashboardFilters) {
  const { data } = useApiQuery<any[]>(
    ["v_income_expense_series", filters],
    {
      strategy: "supabase",
      supabase: {
        table: "v_income_expense_series",
        operation: "select",
        select: "date,income,expense,currency",
        filters: buildViewFilters(filters),
      },
    }
  );

  const rows = useMemo<IncomeExpenseRow[]>(
    () =>
      (data ?? []).map((r) => ({
        date: String(r.date).slice(0, 10),
        income: Number(r.income ?? 0),
        expense: Number(r.expense ?? 0),
        currency: r.currency as Currency | undefined,
      })),
    [data]
  );

  return rows;
}