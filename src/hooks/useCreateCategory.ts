import { useApi } from "@/hooks/useApi";
import type { Category, CategoryInput } from "@/types";

type UpsertArgs = {
  values: CategoryInput;
  editingId?: string;
};

export function useCreateCategory() {
  const mutation = useApi<Category[]>();

  const upsert = async ({ values, editingId }: UpsertArgs) => {
    if (editingId) {
      return mutation.mutateAsync({
        strategy: "supabase",
        supabase: {
          table: "categories",
          operation: "update",
          values,
          filters: [{ column: "id", op: "eq", value: editingId }],
        },
      });
    }
    return mutation.mutateAsync({
      strategy: "supabase",
      supabase: {
        table: "categories",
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