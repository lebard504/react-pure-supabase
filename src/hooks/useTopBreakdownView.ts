import { useMemo } from "react";
import { useApiQuery } from "@/hooks/useApi";
import type { Currency, DashboardFilters, SupabaseFilter, TopKind, TopMode, TopRow } from "@/types";

function buildFilters(f: DashboardFilters, kind: Exclude<TopKind, "transfer">): SupabaseFilter[] {
  const out: SupabaseFilter[] = [];
  out.push({ column: "kind", op: "eq", value: kind });
  if (f.currency)   out.push({ column: "currency", op: "eq", value: f.currency });
  if (f.accountId)  out.push({ column: "account_id", op: "eq", value: f.accountId });
  if (f.categoryId) out.push({ column: "category_id", op: "eq", value: f.categoryId });
  if (f.from)       out.push({ column: "date", op: "gte", value: f.from });
  if (f.to)         out.push({ column: "date", op: "lte", value: f.to });
  return out;
}

export function useTopBreakdownView(
  filters: DashboardFilters,
  mode: TopMode,
  kind: TopKind,
  topN = 5
) {
  if (kind === "transfer") return [];

  const table = mode === "categories" ? "v_top_categories" : "v_top_accounts";

  const { data } = useApiQuery<any[]>(
    [table, filters, kind],
    {
      strategy: "supabase",
      supabase: {
        table,
        operation: "select",
        select: "name,value,currency",
        filters: buildFilters(filters, kind),
      },
    }
  );

  return useMemo<TopRow[]>(
    () =>
      (data ?? [])
        .map((r) => ({
          name: String(r.name),
          value: Number(r.value ?? 0),
          currency: r.currency as Currency | undefined,
        }))
        .sort((a, b) => b.value - a.value)
        .slice(0, topN),
    [data, topN]
  );
}