import { useApiQuery } from "@/hooks/useApi";
import type { Account } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { useCurrentUserId } from "./useCurrentUser";

const MOCK: Account[] = [
  { id: "acc_1", name: "BBVA - Nómina", type: "bank", currency: "HNL", initial_balance: 12450.33, created_at: "2024-08-01" },
  { id: "acc_2", name: "Efectivo",     type: "cash", currency: "HNL", initial_balance:  950.00,   created_at: "2024-07-12" },
  { id: "acc_3", name: "Visa Crédito", type: "card", currency: "USD", initial_balance: -320.75,   created_at: "2024-06-20" },
];

type Mode = "mock" | "api";

export function useAccounts(mode: Mode = "api") {
  if (mode === "mock") {
    return useQuery<Account[]>({
      queryKey: ["accounts", "mock"],
      queryFn: async () => {
        await new Promise((r) => setTimeout(r, 350));
        return MOCK;
      },
    });
  }

  const userId = useCurrentUserId();

  return useApiQuery<Account[]>(
    ["accounts", "list", userId],
    {
      strategy: "supabase",
      supabase: {
        table: "accounts",
        operation: "select",
        select: "*",
        filters: userId ? [{ column: "user_id", op: "eq", value: userId }] : [],
        debug: false,
      },
    }
  );
}