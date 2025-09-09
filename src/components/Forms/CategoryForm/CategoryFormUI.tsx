import { useFormContext } from "react-hook-form";
import { Button, Label } from "flowbite-react";
import { InputField } from "@/components/utils/InputField";
import { SelectField } from "@/components/utils/SelectField";
import type { CategoryInput } from "@/types";
import { useTranslation } from "react-i18next";
import { useContext } from "react";
import { CategoriesContext } from "@/components/Contexts/CategoriesContext";

export const CategoryFormUI = () => {
  const { register, handleSubmit, formState: { errors } } = useFormContext<CategoryInput>();
  const { t } = useTranslation("common");
  const { submitCategory, editing } = useContext(CategoriesContext);

  const onSubmit = handleSubmit(async (values) => {
    await submitCategory(
      { name: values.name, kind: values.kind, color: values.color || null },
      editing?.id
    );
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField id="name" label={t("name")} register={register} required error={errors.name} />
        <SelectField
          id="kind"
          label={t("type")}
          register={register}
          options={{ income: t("category_kind.income"), expense: t("category_kind.expense") }}
          required
          error={errors.kind as any}
        />

        <div className="md:col-span-2">
          <Label htmlFor="color">{t("color")}</Label>
          <div className="mt-1">
            <input
              id="color"
              type="color"
              defaultValue="#16a34a"
              {...register("color")}
              className="h-10 w-16 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 p-1"
            />
          </div>
          {errors.color && (
            <p className="mt-1 text-xs text-red-600">{String(errors.color.message || "")}</p>
          )}
        </div>
      </div>

      <div className="text-right">
        <Button type="submit" color="dark">
          {editing ? t("save") : t("create")}
        </Button>
      </div>
    </form>
  );
};