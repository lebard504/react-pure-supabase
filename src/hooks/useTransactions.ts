import { useApiQuery } from "@/hooks/useApi";
import type { TransactionView } from "@/types";

export function useTransactions() {
  return useApiQuery<TransactionView[]>(
    ["transactions", "list"],
    {
      strategy: "supabase",
      supabase: {
        table: "transactions",
        operation: "select",
        select: `
          id,
          description,
          amount,
          currency,
          kind:type,
          created_at,
          account:accounts(id,name),
          category:categories(id,name,color)
        `,
        debug: true
      },
    }
  );
}