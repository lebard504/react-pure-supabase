import { useApi } from "@/hooks/useApi";
import type { TransactionView } from "@/types/TransactionType";

export function useDeleteTransaction() {
  const mutation = useApi<TransactionView[]>();

  const remove = async (id: string) => {
    return mutation.mutateAsync({
      strategy: "supabase",
      supabase: {
        table: "transactions",
        operation: "delete",
        filters: [{ column: "id", op: "eq", value: id }],
      },
    });
  };

  return { remove, isLoading: mutation.isPending, error: mutation.error };
}