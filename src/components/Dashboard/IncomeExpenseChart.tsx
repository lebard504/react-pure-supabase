import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

type Row = { date: string; income: number; expense: number };

type Props = {
  data?: Row[];
  currency?: "HNL" | "USD";
  height?: number;
};

export function IncomeExpenseChart({ data, currency = "HNL", height = 260 }: Props) {
  const rows = data ?? [];
  const nf = useMemo(
    () => new Intl.NumberFormat(undefined, { style: "currency", currency, maximumFractionDigits: 2 }),
    [currency]
  );

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={rows} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="inc" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#16a34a" stopOpacity={0.35}/>
              <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.35}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700"/>
          <XAxis dataKey="date" className="text-xs fill-gray-600 dark:fill-gray-300"/>
          <YAxis
            className="text-xs fill-gray-600 dark:fill-gray-300"
            tickFormatter={(v) => nf.format(v as number).replace(/[A-Z]{3}/, "").trim()}
          />
          <Tooltip
            formatter={(value: any, name: any) => [nf.format(value as number), name]}
            labelFormatter={(l) => `Fecha: ${l}`}
          />
          <Legend />
          <Area name="Ingresos" type="monotone" dataKey="income" stroke="#16a34a" fill="url(#inc)" strokeWidth={2} />
          <Area name="Egresos" type="monotone" dataKey="expense" stroke="#ef4444" fill="url(#exp)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}