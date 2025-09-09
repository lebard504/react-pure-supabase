import { useForm } from "react-hook-form";
import { AccountInput } from "@/types";

export function useAccountForm(defaults?: Partial<AccountInput>) {
  const methods = useForm<AccountInput>({
    defaultValues: { name: "", type: "bank", currency: "HNL", initial_balance: 0, ...defaults },
    mode: "onSubmit",
  });

  return { methods };
}