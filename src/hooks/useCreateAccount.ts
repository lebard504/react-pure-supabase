import { useApi } from "@/hooks/useApi";
import type { Account, AccountInput } from "@/types";

type UpsertArgs = {
  values: AccountInput;
  editingId?: string;
};

export function useCreateAccount() {
  const mutation = useApi<Account[]>();

  const upsert = async ({ values, editingId }: UpsertArgs) => {
    if (editingId) {
      return mutation.mutateAsync({
        strategy: "supabase",
        supabase: {
          table: "accounts",
          operation: "update",
          values,
          filters: [{ column: "id", op: "eq", value: editingId }],
        },
      });
    }
    return mutation.mutateAsync({
      strategy: "supabase",
      supabase: {
        table: "accounts",
        operation: "insert",
        values,
      },
    });
  };

  return {
    upsert,
    isLoading: mutation.isPending,
    error: mutation.error,
  };
}