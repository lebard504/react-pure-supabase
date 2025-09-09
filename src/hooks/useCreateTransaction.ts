import { useApi } from "@/hooks/useApi";
import type { TransactionInput } from "@/types";

type UpsertArgs = {
  values: TransactionInput;
  editingId?: string;
};

export function useCreateTransaction() {
  const mutation = useApi<any>();

  const upsert = async ({ values, editingId }: UpsertArgs) => {
    const payload = {
      description: values.description,
      amount: values.amount,
      currency: values.currency,
      type: values.kind,
      account_id: values.account_id,
      category_id: values.category_id,
    };

    if (editingId) {
      return mutation.mutateAsync({
        strategy: "supabase",
        supabase: {
          table: "transactions",
          operation: "update",
          values: payload,
          filters: [{ column: "id", op: "eq", value: editingId }],
          debug: true,
        },
      });
    }

    return mutation.mutateAsync({
      strategy: "supabase",
      supabase: {
        table: "transactions",
        operation: "insert",
        values: payload,
        debug: true,
      },
    });
  };

  return {
    upsert,
    isLoading: mutation.isPending,
    error: mutation.error,
  };
}