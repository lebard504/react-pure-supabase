import { useApiQuery } from "@/hooks/useApi";
import { useCurrentUserId } from "./useCurrentUser";

const userId = useCurrentUserId();

export function useAccountsMiniFull() {
  return useApiQuery<{ id: string; name: string; currency: "HNL" | "USD" }[]>(
    ["accounts","mini-full"],
    {
      strategy:"supabase",
      supabase: {
        table:"accounts",
        operation:"select",
        select:"id,name,currency",
        filters: userId ? [{ column: "user_id", op: "eq", value: userId }] : [],
      },
    }
  );
}