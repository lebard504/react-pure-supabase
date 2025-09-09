import { useMemo } from "react";
import { useApiQuery } from "@/hooks/useApi";
import type { Currency, DashboardFilters, SupabaseFilter } from "@/types";

function buildFilters(f: DashboardFilters): SupabaseFilter[] {
  const out: SupabaseFilter[] = [];
  if (f.currency)   out.push({ column: "currency", op: "eq", value: f.currency });
  if (f.accountId)  out.push({ column: "account_id", op: "eq", value: f.accountId });
  if (f.categoryId) out.push({ column: "category_id", op: "eq", value: f.categoryId });
  if (f.from)       out.push({ column: "date", op: "gte", value: f.from });
  if (f.to)         out.push({ column: "date", op: "lte", value: f.to });
  return out;
}

export type CategoryRow = { name: string; value: number; currency?: Currency };

export function useCategoryBreakdownView(filters: DashboardFilters) {
  const { data } = useApiQuery<any[]>(
    ["v_category_breakdown", filters],
    {
      strategy: "supabase",
      supabase: {
        table: "v_category_breakdown",
        operation: "select",
        select: "name,value,currency",
        filters: buildFilters(filters),
      },
    }
  );

  return useMemo<CategoryRow[]>(
    () =>
      (data ?? []).map((r) => ({
        name: String(r.name),
        value: Number(r.value ?? 0),
        currency: r.currency as Currency | undefined,
      })),
    [data]
  );
}