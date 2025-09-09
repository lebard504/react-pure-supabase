import React from "react";
import { Card, Button, Tooltip } from "flowbite-react";
import { useTranslation } from "react-i18next";
import type { TransactionView } from "@/types";
import { HiArrowRight } from "react-icons/hi";

type Props = {
  data: TransactionView[];
  onViewAll?: () => void;
  maxItems?: number;
};

export function LastMovements({ data, onViewAll, maxItems = 5 }: Props) {
  const { t } = useTranslation("common");
  const list = data.slice(0, maxItems);

  return (
    <Card className="bg-white dark:bg-gray-800 dark:border-gray-700 shadow">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-medium text-charcoal dark:text-white">
          {t("last_movements")}
        </h3>
        {onViewAll && (
          <Button
            size="xs"
            color="light"
            onClick={onViewAll}
            className="flex items-center gap-1"
          >
            {t("view_all")}
            <HiArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>

      {list.length === 0 ? (
        <div className="text-sm text-steelGray dark:text-gray-300">
          {t("no_data")}
        </div>
      ) : (
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {list.map((tx) => (
            <li
              key={tx.id}
              className="py-2 flex items-center justify-between text-sm"
            >
              <div>
                <p className="font-medium text-charcoal dark:text-white">
                  {tx.description}
                </p>
                <p className="text-xs text-steelGray dark:text-gray-400">
                  {new Date(tx.created_at).toLocaleDateString()}
                </p>
              </div>
              <div
                className={`font-semibold ${
                  tx.kind === "income"
                    ? "text-green-600"
                    : tx.kind === "expense"
                    ? "text-red-600"
                    : "text-blue-600"
                }`}
              >
                {new Intl.NumberFormat(undefined, {
                  style: "currency",
                  currency: tx.currency,
                }).format(tx.amount)}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}