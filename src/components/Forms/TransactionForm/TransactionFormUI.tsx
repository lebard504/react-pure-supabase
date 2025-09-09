import { useFormContext, useWatch } from "react-hook-form";
import { Button } from "flowbite-react";
import { InputField } from "@/components/utils/InputField";
import { SelectField } from "@/components/utils/SelectField";
import type { TransactionInput } from "@/types";
import { useTranslation } from "react-i18next";
import { useContext, useEffect } from "react";
import { TransactionsContext } from "@/components/Contexts/TransactionsContext";
import { TextareaField } from "@/components/utils/TextareaField";

export const TransactionFormUI = () => {
  const { register, handleSubmit, formState: { errors }, setValue, control } = useFormContext<TransactionInput>();
  const { t } = useTranslation("common");
  const {
    submitTransaction,
    editing,
    accountOptions,
    categoryOptions,
    categoryKindById,
    accountCurrencyById,
  } = useContext(TransactionsContext);

  const accountId = useWatch({ control, name: "account_id" });
  const categoryId = useWatch({ control, name: "category_id" });

  useEffect(() => {
    if (accountId && accountCurrencyById.has(accountId)) {
      setValue("currency", accountCurrencyById.get(accountId)!);
    }
  }, [accountId, accountCurrencyById, setValue]);

  useEffect(() => {
    if (categoryId && categoryKindById.has(categoryId)) {
      setValue("kind", categoryKindById.get(categoryId)!);
    }
  }, [categoryId, categoryKindById, setValue]);

  const onSubmit = handleSubmit(async (values) => {
    await submitTransaction(
        {
          description: values.description,
          amount: Number(values.amount),
          currency: values.currency,
          kind: values.kind,
          account_id: values.account_id ?? null,
          category_id: values.category_id ?? null,
        },
        editing?.id
    );
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <TextareaField
        id="description"
        labelKey="description"
        register={register}
        required
        error={errors.description}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField id="amount" label={t("amount")} register={register} type="number" required error={errors.amount} />

        <SelectField
          id="account_id"
          label={t("account")}
          register={register}
          options={accountOptions}
          required
          error={errors.account_id as any}
        />

        <SelectField
          id="category_id"
          label={t("category")}
          register={register}
          options={categoryOptions}
          required
          error={errors.category_id as any}
        />

        <SelectField
          id="currency"
          label={t("currency")}
          register={register}
          options={{ HNL: "HNL", USD: "USD" }}
          error={errors.currency}
          disabled
        />

        <SelectField
          id="kind"
          label={t("tx_kind")}
          register={register}
          options={{ income: t("income"), expense: t("expense"), transfer: t("transfer") }}
          error={errors.kind as any}
          disabled
        />
      </div>

      <div className="text-right">
        <Button type="submit" color="dark">{editing ? t("save") : t("create")}</Button>
      </div>
    </form>
  );
};