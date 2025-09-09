import React, { useContext, useMemo, useState, useEffect } from "react";
import { Card, Select, Button } from "flowbite-react";
import { useTranslation } from "react-i18next";
import { DashboardContext } from "@/components/Contexts/DashboardContext";
import { IncomeExpenseChart } from "./IncomeExpenseChart";
import { CategoryBreakdownChart } from "./CategoryBreakdownChart";
import { LastMovements } from "./LastMovements";
import { NetBalanceTrend, TopBreakdown } from "@/components/Dashboard";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/routes";

export function DashboardView() {
  const { t } = useTranslation("common");
  const navigate = useNavigate();

  const {
    accountsMini,
    categoriesMini,
    filters,
    setFrom,
    setTo,
    setAccountId,
    setCategoryId,
    clearFilters,
    currency,
    tx,
    incomeExpense,
    categoryBreakdown,
    netTrend,
    topCategories,
    lastMovements,
  } = useContext(DashboardContext);

  const [fromLocal, setFromLocal] = useState<string>(filters.from ?? "");
  const [toLocal, setToLocal] = useState<string>(filters.to ?? "");

  useEffect(() => { setFromLocal(filters.from ?? ""); }, [filters.from]);
  useEffect(() => { setToLocal(filters.to ?? ""); }, [filters.to]);

  const cur = currency ?? "HNL";

  const { kpiIncome, kpiExpense, kpiNet } = useMemo(() => {
    const month = new Date().toISOString().slice(0, 7);
    let inc = 0, exp = 0;
    for (const t of tx) {
      const d = (t.occurred_at ?? t.created_at).slice(0, 7);
      if (d !== month) continue;
      if (t.kind === "income") inc += t.amount;
      if (t.kind === "expense") exp += Math.abs(t.amount);
    }
    return { kpiIncome: inc, kpiExpense: exp, kpiNet: inc - exp };
  }, [tx]);

  const fmt = (v: number) =>
    new Intl.NumberFormat(undefined, { style: "currency", currency: cur }).format(v);

  const rangeLabel = useMemo(() => {
    const a = fromLocal || filters.from || "";
    const b = toLocal || filters.to || "";
    return a && b ? `${a} / ${b}` : "";
  }, [fromLocal, toLocal, filters.from, filters.to]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-charcoal dark:text-white">{t("dashboard")}</h2>
          <p className="text-sm text-steelGray dark:text-gray-300">{t("dashboard_subtitle")}</p>
        </div>

        <div className="w-full sm:w-auto">
          <Card className="!bg-white !border-gray-200 dark:!bg-gray-900 dark:!border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
              <div className="flex flex-col">
                <label className="text-xs text-steelGray dark:text-gray-300 mb-1">{t("from")}</label>
                <input
                  type="date"
                  value={fromLocal}
                  onChange={(e) => setFromLocal(e.target.value)}
                  className="rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-charcoal dark:text-white"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-xs text-steelGray dark:text-gray-300 mb-1">{t("to")}</label>
                <input
                  type="date"
                  value={toLocal}
                  onChange={(e) => setToLocal(e.target.value)}
                  className="rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-charcoal dark:text-white"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-xs text-steelGray dark:text-gray-300 mb-1">{t("account")}</label>
                <Select
                  value={filters.accountId ?? ""}
                  onChange={(e) => setAccountId(e.target.value || null)}
                >
                  {accountsMini.map((a) => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </Select>
              </div>

              <div className="flex flex-col">
                <label className="text-xs text-steelGray dark:text-gray-300 mb-1">{t("currency")}</label>
                <Select value={cur} disabled>
                  <option value={cur}>{cur}</option>
                </Select>
              </div>

              <div className="flex flex-col">
                <label className="text-xs text-steelGray dark:text-gray-300 mb-1">{t("category")}</label>
                <Select
                  value={filters.categoryId ?? ""}
                  onChange={(e) => setCategoryId(e.target.value || null)}
                >
                  <option value="">{t("all_categories")}</option>
                  {categoriesMini.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </Select>
              </div>

              <div className="flex items-end gap-2">
                <Button 
                    color="light"
                    className="text-charcoal dark:text-white"
                    onClick={() => { setFrom(fromLocal || null); setTo(toLocal || null); }}
                >
                  {t("apply")}
                </Button>
                <Button
                  color="light"
                  onClick={() => {
                    setFromLocal("");
                    setToLocal("");
                    clearFilters();
                  }}
                >
                  {t("clear")}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-white dark:bg-gray-800 dark:border-gray-700 shadow">
          <h5 className="text-sm text-steelGray dark:text-gray-300">{t("income_month")} {rangeLabel && <span className="text-xs">({rangeLabel})</span>}</h5>
          <p className="mt-2 text-2xl font-bold text-charcoal dark:text-white">{fmt(kpiIncome)}</p>
        </Card>
        <Card className="bg-white dark:bg-gray-800 dark:border-gray-700 shadow">
          <h5 className="text-sm text-steelGray dark:text-gray-300">{t("expense_month")} {rangeLabel && <span className="text-xs">({rangeLabel})</span>}</h5>
          <p className="mt-2 text-2xl font-bold text-charcoal dark:text-white">{fmt(kpiExpense)}</p>
        </Card>
        <Card className="bg-white dark:bg-gray-800 dark:border-gray-700 shadow">
          <h5 className="text-sm text-steelGray dark:text-gray-300">{t("net_balance")} {rangeLabel && <span className="text-xs">({rangeLabel})</span>}</h5>
          <p className="mt-2 text-2xl font-bold text-charcoal dark:text-white">{fmt(kpiNet)}</p>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="bg-white dark:bg-gray-800 dark:border-gray-700 shadow">
          <div className="mb-2 text-sm text-steelGray dark:text-gray-300">{t("chart_income_expense")}</div>
          <IncomeExpenseChart data={incomeExpense} currency={cur} />
        </Card>
        <Card className="bg-white dark:bg-gray-800 dark:border-gray-700 shadow">
          <div className="mb-2 text-sm text-steelGray dark:text-gray-300">{t("chart_categories")}</div>
          <CategoryBreakdownChart data={categoryBreakdown} currency={cur} />
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="bg-white dark:bg-gray-800 dark:border-gray-700 shadow">
          <div className="mb-2 text-sm text-steelGray dark:text-gray-300">{t("balance_trend")}</div>
          <NetBalanceTrend currency={cur} data={netTrend} />
        </Card>
        <Card className="bg-white dark:bg-gray-800 dark:border-gray-700 shadow">
          <div className="mb-2 text-sm text-steelGray dark:text-gray-300">{t("top_categories")}</div>
          <TopBreakdown currency={cur} title={t("top_categories")} data={topCategories} />
        </Card>
      </section>

      <LastMovements
        data={lastMovements}
        maxItems={5}
        onViewAll={() => navigate(ROUTES.movements.base)}
      />
    </div>
  );
}