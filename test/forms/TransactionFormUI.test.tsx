import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm, FormProvider } from "react-hook-form";

import { TransactionFormUI } from "@/components/Forms/TransactionForm/TransactionFormUI";
import { TransactionsContext } from "@/components/Contexts/TransactionsContext";
import type { TransactionInput } from "@/types";

// Mock i18n (t just returns the key)
jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (k: string) => k }),
}));

// ---------- helper wrapper ----------
type CtxValue = React.ContextType<typeof TransactionsContext>;

function Wrapper({
  ctxValue,
  defaultValues,
}: {
  ctxValue: CtxValue;
  defaultValues?: Partial<TransactionInput>;
}) {
  const methods = useForm<TransactionInput>({
    defaultValues: {
      description: "",
      amount: "" as unknown as number,
      currency: "HNL",
      kind: "income",
      account_id: "",
      category_id: "",
      ...defaultValues,
    },
  });

  return (
    <TransactionsContext.Provider value={ctxValue}>
      <FormProvider {...methods}>
        <TransactionFormUI />
      </FormProvider>
    </TransactionsContext.Provider>
  );
}

// ---------- tests ----------
describe("TransactionFormUI", () => {
  const submitTransaction = jest.fn();
  const baseCtx: CtxValue = {
    submitTransaction,
    editing: null,
    accountOptions: { a1: "Main" },
    categoryOptions: { c1: "Food", c2: "Salary" },
    categoryKindById: new Map([
      ["c1", "expense"],
      ["c2", "income"],
    ]),
    accountCurrencyById: new Map([["a1", "USD"]]),
  } as unknown as CtxValue;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("auto-fills currency and kind when account and category change", async () => {
    render(<Wrapper ctxValue={baseCtx} />);

    // Select account (should set currency = USD)
    await userEvent.selectOptions(screen.getByLabelText("account"), "a1");
    // Select category 'Food' (should set kind = expense)
    await userEvent.selectOptions(screen.getByLabelText("category"), "c1");

    // Disabled fields should still reflect derived values
    expect(screen.getByLabelText("currency")).toHaveValue("USD");
    expect(screen.getByLabelText("tx_kind")).toHaveValue("expense");
  });

  it("submits correctly mapped values", async () => {
    render(
      <Wrapper
        ctxValue={baseCtx}
        defaultValues={{ description: "Coffee", amount: 3, account_id: "a1", category_id: "c1" }}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: "create" }));

    expect(submitTransaction).toHaveBeenCalledTimes(1);
    expect(submitTransaction).toHaveBeenCalledWith(
      {
        description: "Coffee",
        amount: 3,
        currency: "USD",   // derived from account a1
        kind: "expense",   // derived from category c1
        account_id: "a1",
        category_id: "c1",
      },
      undefined
    );
  });

  it("shows derived values even if fields are disabled", async () => {
    render(
      <Wrapper
        ctxValue={baseCtx}
        defaultValues={{ account_id: "a1", category_id: "c2" }}
      />
    );

    expect(screen.getByLabelText("currency")).toHaveValue("USD");
    expect(screen.getByLabelText("tx_kind")).toHaveValue("income");
  });
});