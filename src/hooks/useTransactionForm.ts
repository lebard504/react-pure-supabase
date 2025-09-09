import { useForm } from "react-hook-form";
import type { TransactionInput } from "@/types";

export function useTransactionForm(defaults?: Partial<TransactionInput>) {
  const methods = useForm<TransactionInput>({
    defaultValues: {
      account_id: defaults?.account_id ?? "",
      category_id: defaults?.category_id ?? null,
      amount: defaults?.amount ?? 0,
      currency: defaults?.currency ?? "HNL",
      description: defaults?.description ?? "",
    },
  });

  return { methods };
}