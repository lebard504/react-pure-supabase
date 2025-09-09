import { useForm } from "react-hook-form";
import type { CategoryInput } from "@/types";

export function useCategoryForm(defaultValues?: Partial<CategoryInput>) {
  const methods = useForm<CategoryInput>({
    defaultValues: {
      name: "",
      kind: "expense",
      color: "",
      ...defaultValues,
    },
  });
  return { methods };
}