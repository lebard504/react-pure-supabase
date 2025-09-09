import { useApiQuery } from "@/hooks/useApi";
import type { Category } from "@/types";
import { useQuery } from "@tanstack/react-query";

const MOCK: Category[] = [
  { id: "cat_1", name: "Salario",  kind: "income",  color: "#10b981", created_at: "2024-08-01" },
  { id: "cat_2", name: "Comida",   kind: "expense", color: "#ef4444", created_at: "2024-08-10" },
  { id: "cat_3", name: "Transporte", kind: "expense", color: "#3b82f6", created_at: "2024-08-12" },
];

type Mode = "mock" | "api";

export function useCategories(mode: Mode = "api") {
  if (mode === "mock") {
    return useQuery<Category[]>({
      queryKey: ["categories", "mock"],
      queryFn: async () => {
        await new Promise((r) => setTimeout(r, 350));
        return MOCK;
      },
    });
  }

  return useApiQuery<Category[]>(
    ["categories", "list"],
    {
      strategy: "supabase",
      supabase: {
        table: "categories",
        operation: "select",
        select: "*",
        debug: true,
      },
    }
  );
}