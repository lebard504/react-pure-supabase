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

export type NetPoint = { date: string; balance: number; currency?: Currency };

export function useNetBalanceTrendView(filters: DashboardFilters) {
  const { data } = useApiQuery<any[]>(
    ["v_net_balance_trend", filters],
    {
      strategy: "supabase",
      supabase: {
        table: "v_net_balance_trend",
        operation: "select",
        select: "date,balance,currency",
        filters: buildFilters(filters),
      },
    }
  );

  return useMemo<NetPoint[]>(
    () =>
      (data ?? []).map((r) => ({
        date: String(r.date).slice(0, 10),
        balance: Number(r.balance ?? 0),
        currency: r.currency as Currency | undefined,
      })),
    [data]
  );
}