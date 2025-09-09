
import { Card } from "flowbite-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useTranslation } from "react-i18next";

type Point = { date: string; balance: number };
type Props = { currency: "HNL" | "USD"; data: Point[]; title?: string };

export function NetBalanceTrend({ currency, data, title }: Props) {
  const { t } = useTranslation("common");
  return (
    <Card className="bg-white dark:bg-gray-800 dark:border-gray-700 shadow">
      <h5 className="text-sm text-steelGray dark:text-gray-300">{title ?? t("net_balance")}</h5>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 12, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} width={70} tickFormatter={(v) => new Intl.NumberFormat(undefined, { style: "currency", currency }).format(Number(v))} />
            <Tooltip formatter={(v: any) => new Intl.NumberFormat(undefined, { style: "currency", currency }).format(Number(v))} labelClassName="text-xs" />
            <Line type="monotone" dataKey="balance" stroke="#2563eb" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}