import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { balanceTrendData } from "@/data/mockTransactions";
import { useFinanceStore } from "@/store/useFinanceStore";
import { useMemo } from "react";

const PIE_COLORS = [
  "hsl(168, 60%, 40%)", "hsl(262, 50%, 55%)", "hsl(35, 90%, 55%)",
  "hsl(200, 70%, 50%)", "hsl(340, 65%, 55%)", "hsl(90, 50%, 45%)", "hsl(20, 70%, 50%)",
];

export function BalanceChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h3 className="text-sm font-semibold text-card-foreground mb-4">Balance Trend</h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={balanceTrendData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
          <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
          <Tooltip
            contentStyle={{
              borderRadius: "0.5rem",
              border: "1px solid hsl(220,13%,91%)",
              fontSize: 13,
            }}
            formatter={(val) => [`$${Number(val ?? 0).toLocaleString()}`, "Balance"]}
          />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="hsl(168, 60%, 40%)"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "hsl(168, 60%, 40%)" }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SpendingPieChart() {
  const transactions = useFinanceStore((s) => s.transactions);

  const data = useMemo(() => {
    const map: Record<string, number> = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return Object.entries(map).map(([name, value]) => ({ name, value: +value.toFixed(2) }));
  }, [transactions]);

  if (!data.length) {
    return (
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex items-center justify-center h-[320px]">
        <p className="text-muted-foreground text-sm">No expense data yet</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h3 className="text-sm font-semibold text-card-foreground mb-4">Spending by Category</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
            label={({ name, percent }) => `${name} ${(((percent ?? 0) * 100)).toFixed(0)}%`}
            labelLine={false}
            fontSize={11}
          >
            {data.map((_, idx) => (
              <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(val) => `$${Number(val ?? 0).toLocaleString()}`} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
