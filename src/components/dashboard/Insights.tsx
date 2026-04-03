import { useMemo } from "react";
import { TrendingUp, TrendingDown, PiggyBank, AlertTriangle } from "lucide-react";
import { useFinanceStore } from "@/store/useFinanceStore";

export default function Insights() {
  const transactions = useFinanceStore((s) => s.transactions);

  const stats = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const totalExpense = transactions
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
    const netSavings = totalIncome - totalExpense;

    // highest spending category
    const catMap: Record<string, number> = {};
    transactions.filter((t) => t.type === "expense").forEach((t) => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount;
    });
    const topCategory = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0];

    // spending insight
    const totalExp = totalExpense || 1;
    const topPct = topCategory ? ((topCategory[1] / totalExp) * 100).toFixed(0) : "0";

    return { totalIncome, totalExpense, netSavings, topCategory, topPct };
  }, [transactions]);

  const cards = [
    {
      title: "Monthly Income",
      value: `$${stats.totalIncome.toLocaleString()}`,
      icon: TrendingUp,
      color: "text-income",
      bg: "bg-income/10",
    },
    {
      title: "Monthly Expenses",
      value: `$${stats.totalExpense.toLocaleString()}`,
      icon: TrendingDown,
      color: "text-expense",
      bg: "bg-expense/10",
    },
    {
      title: "Net Savings",
      value: `$${stats.netSavings.toLocaleString()}`,
      icon: PiggyBank,
      color: stats.netSavings >= 0 ? "text-income" : "text-expense",
      bg: stats.netSavings >= 0 ? "bg-income/10" : "bg-expense/10",
    },
    {
      title: "Top Spending",
      value: stats.topCategory ? stats.topCategory[0] : "N/A",
      icon: AlertTriangle,
      color: "text-chart-3",
      bg: "bg-chart-3/10",
      sub: stats.topCategory
        ? `You spent ${stats.topPct}% of expenses on ${stats.topCategory[0]}`
        : undefined,
    },
  ];

  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold text-foreground">Insights</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((c) => (
          <div key={c.title} className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className={`h-9 w-9 rounded-lg ${c.bg} flex items-center justify-center`}>
                <c.icon className={`h-4 w-4 ${c.color}`} />
              </div>
              <span className="text-sm font-medium text-muted-foreground">{c.title}</span>
            </div>
            <p className={`text-xl font-bold ${c.color}`}>{c.value}</p>
            {c.sub && <p className="text-xs text-muted-foreground mt-1">{c.sub}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
