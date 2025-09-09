import { FormProvider } from "react-hook-form";
import { useCategoryForm } from "@/hooks/useCategoryForm";
import { CategoryFormUI } from "./CategoryFormUI";
import { useContext, useMemo } from "react";
import { CategoriesContext } from "@/components/Contexts/CategoriesContext";
import type { CategoryInput } from "@/types";

export const CategoryForm = () => {
  const { editing } = useContext(CategoriesContext);

  const defaults = useMemo<Partial<CategoryInput> | undefined>(() => {
    if (!editing) return undefined;
    return {
      name: editing.name,
      kind: editing.kind,
      color: editing.color ?? "",
    };
  }, [editing]);

  const { methods } = useCategoryForm(defaults);

  return (
    <FormProvider {...methods}>
      <CategoryFormUI />
    </FormProvider>
  );
};