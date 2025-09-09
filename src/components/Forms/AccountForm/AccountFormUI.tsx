import { useFormContext } from "react-hook-form";
import { Button } from "flowbite-react";
import { InputField } from "@/components/utils/InputField";
import { SelectField } from "@/components/utils/SelectField";
import type { AccountInput } from "@/types";
import { useTranslation } from "react-i18next";
import { useContext } from "react";
import { AccountsContext } from "@/components/Contexts/AccountsContext";

export const AccountFormUI = () => {
  const { register, handleSubmit, formState: { errors } } = useFormContext<AccountInput>();
  const { t } = useTranslation("common");
  const { submitAccount, editing } = useContext(AccountsContext);

  const onSubmit = handleSubmit(async (values) => {
    await submitAccount(
      {
        name: values.name,
        type: values.type,
        currency: values.currency,
        initial_balance: Number(values.initial_balance ?? 0),
      },
      editing?.id
    );
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField id="name" label={t("name")} register={register} required error={errors.name} />
        <SelectField
          id="type"
          label={t("type")}
          register={register}
          options={{ bank: t("account_type.bank"), cash: t("account_type.cash"), card: t("account_type.card") }}
          required
          error={errors.type as any}
        />
        <SelectField
          id="currency"
          label={t("currency")}
          register={register}
          options={{ HNL: "HNL", USD: "USD" }}
          required
          error={errors.currency}
          className="md:col-span-1"
        />
        <InputField
          id="initial_balance"
          label={t("balance")}
          register={register}
          type="number"
          error={errors.initial_balance as any}
          className="md:col-span-1"
        />
      </div>

      <div className="text-right">
        <Button type="submit" color="dark">
          {editing ? t("save") : t("create")}
        </Button>
      </div>
    </form>
  );
};