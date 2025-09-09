import { Card } from "flowbite-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useTranslation } from "react-i18next";

type Row = { name: string; value: number };
type Props = { currency: "HNL" | "USD"; data: Row[]; title?: string };

export function TopBreakdown({ currency, data, title }: Props) {
  const { t } = useTranslation("common");
  return (
    <Card className="bg-white dark:bg-gray-800 dark:border-gray-700 shadow">
      <h5 className="text-sm text-steelGray dark:text-gray-300">{title ?? t("top_categories")}</h5>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 12, right: 16, left: 16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis type="number" tick={{ fontSize: 12 }} tickFormatter={(v) => new Intl.NumberFormat(undefined, { style: "currency", currency }).format(Number(v))} />
            <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v: any) => new Intl.NumberFormat(undefined, { style: "currency", currency }).format(Number(v))} labelClassName="text-xs" />
            <Bar dataKey="value" fill="#10b981" radius={[4, 4, 4, 4]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}