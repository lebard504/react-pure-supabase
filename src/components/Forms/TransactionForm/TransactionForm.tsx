import { FormProvider } from "react-hook-form";
import { useTransactionForm } from "@/hooks/useTransactionForm";
import { TransactionFormUI } from "./TransactionFormUI";
import { useContext, useMemo } from "react";
import { TransactionsContext } from "@/components/Contexts/TransactionsContext";
import type { TransactionInput } from "@/types";

export const TransactionForm = () => {
  const { editing } = useContext(TransactionsContext);

  const defaults = useMemo<Partial<TransactionInput> | undefined>(() => {
    if (!editing) return undefined;
    return {
      description: editing.description,
      amount: editing.amount,
      currency: editing.currency,
      kind: editing.kind,
      account_id: editing.account?.id ?? null,
      category_id: editing.category?.id ?? null,
    };
  }, [editing]);

  const { methods } = useTransactionForm(defaults);

  return (
    <FormProvider {...methods}>
      <TransactionFormUI />
    </FormProvider>
  );
};