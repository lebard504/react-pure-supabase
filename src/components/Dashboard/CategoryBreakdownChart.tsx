
import React, { useMemo } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

type Row = { name: string; value: number; color?: string };
type Props = { data?: Row[]; currency: "HNL" | "USD"; height?: number };

const FALLBACK = ["#6366F1","#22C55E","#EF4444","#F59E0B","#06B6D4","#A78BFA","#10B981","#F97316","#84CC16","#E11D48"];

export function CategoryBreakdownChart({ data = [], currency, height = 260 }: Props) {
  const nf = useMemo(
    () => new Intl.NumberFormat(undefined, { style: "currency", currency, maximumFractionDigits: 2 }),
    [currency]
  );

  const total = useMemo(() => data.reduce((a, r) => a + r.value, 0), [data]);
  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} paddingAngle={2}>
            {data.map((r, i) => (
              console.info(r, i),
              <Cell key={i} fill={r.color || FALLBACK[i % FALLBACK.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(v: any, n: any) => [nf.format(Number(v)), n as string]} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-2 text-sm text-steelGray dark:text-gray-300">{nf.format(total)}</div>
    </div>
  );
}