import { useState, useEffect } from "react";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { useFinanceStore } from "@/store/useFinanceStore";
import AppSidebar from "@/components/dashboard/AppSidebar";
import Navbar from "@/components/dashboard/Navbar";
import SummaryCard from "@/components/dashboard/SummaryCard";
import { BalanceChart, SpendingPieChart } from "@/components/dashboard/Charts";
import TransactionsTable from "@/components/dashboard/TransactionsTable";
import Insights from "@/components/dashboard/Insights";

export default function Index() {
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { transactions, darkMode } = useFinanceStore();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const totalIncome = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar active={page} onNavigate={setPage} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {page === "dashboard" && (
            <div className="space-y-6 max-w-6xl">
              <h1 className="text-xl font-bold text-foreground">Dashboard</h1>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <SummaryCard title="Total Balance" value={`$${balance.toLocaleString()}`} icon={Wallet} trend="+8.2% from last month" trendUp />
                <SummaryCard title="Total Income" value={`$${totalIncome.toLocaleString()}`} icon={TrendingUp} trend="+12% from last month" trendUp />
                <SummaryCard title="Total Expenses" value={`$${totalExpense.toLocaleString()}`} icon={TrendingDown} trend="-3.1% from last month" trendUp={false} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <BalanceChart />
                <SpendingPieChart />
              </div>
            </div>
          )}

          {page === "transactions" && (
            <div className="space-y-5 max-w-6xl">
              <h1 className="text-xl font-bold text-foreground">Transactions</h1>
              <TransactionsTable />
            </div>
          )}

          {page === "insights" && (
            <div className="max-w-4xl">
              <Insights />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
