import { FormProvider } from "react-hook-form";
import { useAccountForm } from "@/hooks/useAccountForm";
import { AccountFormUI } from "./AccountFormUI";
import { useContext, useMemo } from "react";
import { AccountsContext } from "@/components/Contexts/AccountsContext";
import type { AccountInput } from "@/types";

export const AccountForm = () => {
  const { editing } = useContext(AccountsContext);

  const defaults = useMemo<Partial<AccountInput> | undefined>(() => {
    if (!editing) return undefined;
    return {
      name: editing.name,
      type: editing.type,
      currency: editing.currency,
      initial_balance: editing.initial_balance,
    };
  }, [editing]);

  const { methods } = useAccountForm(defaults);

  return (
    <FormProvider {...methods}>
      <AccountFormUI />
    </FormProvider>
  );
};