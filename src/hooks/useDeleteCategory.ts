import { useApi } from "@/hooks/useApi";
import type { Category } from "@/types";

export function useDeleteCategory() {
  const mutation = useApi<Category[]>();

  const remove = async (id: string) => {
    const res = await mutation.mutateAsync({
      strategy: "supabase",
      supabase: {
        table: "categories",
        operation: "delete",
        filters: [{ column: "id", op: "eq", value: id }],
        debug: true,
      },
    });
    return res;
  };

  return {
    remove,
    isLoading: mutation.isPending,
    error: mutation.error,
  };
}