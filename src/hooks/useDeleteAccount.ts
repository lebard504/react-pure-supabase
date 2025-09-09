import { useApi } from "@/hooks/useApi";
import type { Account } from "@/types";

export function useDeleteAccount() {
  const mutation = useApi<Account[]>();

  const remove = async (id: string) => {
    const res = await mutation.mutateAsync({
      strategy: "supabase",
      supabase: {
        table: "accounts",
        operation: "delete",
        filters: [{ column: "id", op: "eq", value: id }],
        debug: true,
      },
    });
    console.info(JSON.stringify(res));
    if (!Array.isArray(res) || res.length === 0) {
      console.warn("[delete] without result:", res);
    } else {
      console.info("[delete] OK:", res[0]);
    }
    return res;
  };

  return {
    remove,
    isLoading: mutation.isPending,
    error: mutation.error,
  };
}