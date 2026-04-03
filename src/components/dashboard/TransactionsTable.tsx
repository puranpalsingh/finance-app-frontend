import { Search, ArrowUpDown, Pencil, Trash2, Plus } from "lucide-react";
import { useFinanceStore, useFilteredTransactions } from "@/store/useFinanceStore";
import { categories, type Transaction } from "@/data/mockTransactions";
import { useState } from "react";
import AddTransactionModal from "./AddTransactionModal";

const categoryColors: Record<string, string> = {
  Food: "bg-chart-3/15 text-chart-3",
  Shopping: "bg-chart-2/15 text-chart-2",
  Salary: "bg-income/15 text-income",
  Freelance: "bg-chart-1/15 text-chart-1",
  Travel: "bg-chart-4/15 text-chart-4",
  Bills: "bg-chart-5/15 text-chart-5",
  Investment: "bg-chart-6/15 text-chart-6",
};

export default function TransactionsTable() {
  const {
    role, searchQuery, filterCategory, filterType,
    setSearch, setFilterCategory, setFilterType, setSort, deleteTransaction,
  } = useFinanceStore();
  const filtered = useFilteredTransactions();
  const isAdmin = role === "admin";

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const openAdd = () => { setEditingTx(null); setModalOpen(true); };
  const openEdit = (tx: Transaction) => { setEditingTx(tx); setModalOpen(true); };

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm">
      {/* toolbar */}
      <div className="p-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between border-b border-border">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex gap-2 flex-wrap items-center">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="text-sm rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="text-sm rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {isAdmin && (
            <button
              onClick={openAdd}
              className="flex items-center gap-1.5 text-sm font-medium rounded-lg bg-primary text-primary-foreground px-4 py-2 hover:opacity-90 transition-opacity"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          )}
        </div>
      </div>

      {/* table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="px-4 py-3 font-medium cursor-pointer select-none" onClick={() => setSort("date")}>
                <span className="inline-flex items-center gap-1">Date <ArrowUpDown className="h-3 w-3" /></span>
              </th>
              <th className="px-4 py-3 font-medium">Description</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium cursor-pointer select-none" onClick={() => setSort("amount")}>
                <span className="inline-flex items-center gap-1">Amount <ArrowUpDown className="h-3 w-3" /></span>
              </th>
              <th className="px-4 py-3 font-medium">Type</th>
              {isAdmin && <th className="px-4 py-3 font-medium text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} className="text-center py-12 text-muted-foreground">
                  No transactions found
                </td>
              </tr>
            ) : (
              filtered.map((tx) => (
                <tr key={tx.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{tx.date}</td>
                  <td className="px-4 py-3 font-medium text-card-foreground">{tx.description}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryColors[tx.category] || "bg-muted text-muted-foreground"}`}>
                      {tx.category}
                    </span>
                  </td>
                  <td className={`px-4 py-3 font-semibold ${tx.type === "income" ? "text-income" : "text-expense"}`}>
                    {tx.type === "income" ? "+" : "-"}${tx.amount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded ${tx.type === "income" ? "bg-income/10 text-income" : "bg-expense/10 text-expense"}`}>
                      {tx.type}
                    </span>
                  </td>
                  {isAdmin && (
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => openEdit(tx)} className="p-1.5 rounded hover:bg-muted transition-colors mr-1" title="Edit">
                        <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
                      </button>
                      <button onClick={() => deleteTransaction(tx.id)} className="p-1.5 rounded hover:bg-destructive/10 transition-colors" title="Delete">
                        <Trash2 className="h-3.5 w-3.5 text-destructive" />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <AddTransactionModal
          transaction={editingTx}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
