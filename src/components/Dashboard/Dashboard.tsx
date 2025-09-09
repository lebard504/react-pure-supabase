import React, { useEffect, useMemo, useState } from "react";
import { Spinner } from "flowbite-react";
import { useTranslation } from "react-i18next";
import {
  DashboardContext,
  type DashboardFilters,
  type MiniOpt,
} from "@/components/Contexts/DashboardContext";
import { useDashboardData } from "@/hooks/useDashboardData";
import { useAccountsMiniFull } from "@/hooks/useAccountsMini";
import { useCategoriesMini } from "@/hooks/useCategoriesMini";
import type { Currency } from "@/types";

type Props = { children?: React.ReactNode };
type AccountMini = MiniOpt & { currency: Currency };

function monthRangeISO(d = new Date()) {
  const y = d.getFullYear();
  const m = d.getMonth();
  const start = new Date(y, m, 1).toISOString().slice(0, 10);
  const end = new Date(y, m + 1, 0).toISOString().slice(0, 10);
  return { start, end };
}

export function DashboardProvider({ children }: Props) {
  const { t } = useTranslation("common");
  const { start, end } = monthRangeISO();

  const [filters, setFilters] = useState<DashboardFilters>({
    from: start,
    to: end,
    currency: null,
    accountId: null,
    categoryId: null,
  });

  const { data: accountsMiniRaw = [], isLoading: accLoading } = useAccountsMiniFull();
  const { data: categoriesMiniRaw = [], isLoading: catLoading } = useCategoriesMini();

  const accountsMini = accountsMiniRaw as AccountMini[];
  const categoriesMini: MiniOpt[] = categoriesMiniRaw;

  useEffect(() => {
    if (!filters.accountId && accountsMini.length > 0) {
      setFilters((f) => ({ ...f, accountId: accountsMini[0].id }));
    }
  }, [accountsMini, filters.accountId]);

  const selectedAccount = accountsMini.find((a) => a.id === filters.accountId) ?? null;
  const currency: Currency = selectedAccount?.currency ?? "HNL";

  const {
    isLoading: dashLoading,
    isError,
    error,
    tx,
    incomeExpense,
    categoryBreakdown,
    netTrend,
    topCategories,
    topAccounts,
    lastMovements,
  } = useDashboardData({ ...filters, currency });

  const isLoading = accLoading || catLoading || dashLoading;

  const setFrom = (v: string | null) => setFilters((f) => ({ ...f, from: v }));
  const setTo = (v: string | null) => setFilters((f) => ({ ...f, to: v }));
  const setAccountId = (v: string | null) => setFilters((f) => ({ ...f, accountId: v }));
  const setCategoryId = (v: string | null) => setFilters((f) => ({ ...f, categoryId: v }));
  const setCurrency = (_: Currency | null) => {};

  const clearFilters = () => {
    const r = monthRangeISO();
    setFilters({
      from: r.start,
      to: r.end,
      currency: null,
      accountId: accountsMini[0]?.id ?? null,
      categoryId: null,
    });
  };

  const value = useMemo(
    () => ({
      filters,
      setFrom,
      setTo,
      setCurrency,
      setAccountId,
      setCategoryId,
      clearFilters,
      accountsMini,
      categoriesMini,
      currency,
      tx,
      incomeExpense,
      categoryBreakdown,
      netTrend,
      topCategories,
      topAccounts,
      lastMovements,
      isLoading,
      isError,
      error,
    }),
    [
      filters,
      accountsMini,
      categoriesMini,
      currency,
      tx,
      incomeExpense,
      categoryBreakdown,
      netTrend,
      topCategories,
      topAccounts,
      lastMovements,
      isLoading,
      isError,
      error,
    ]
  );

  if (isLoading) {
    return (
      <div className="py-10 grid place-items-center">
        <Spinner size="lg" color="info" />
      </div>
    );
  }

  if (isError) {
    console.error(error);
    return <p className="text-red-600">{t("unknown_error")}</p>;
  }

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}