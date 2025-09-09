import { useApiQuery } from "@/hooks/useApi";
type MiniCat = { id: string; name: string; kind: "income"|"expense"|"transfer" };

export function useCategoriesMini() {
  return useApiQuery<MiniCat[]>(
    ["categories","mini"],
    {
      strategy:"supabase",
      supabase: {
        table:"categories",
        operation:"select",
        select:"id,name,kind",
      },
    }
  );
}