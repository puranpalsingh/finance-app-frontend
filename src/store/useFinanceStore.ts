import { create } from "zustand";
import { mockTransactions, type Transaction } from "@/data/mockTransactions";

type Role = "viewer" | "admin";
type SortField = "date" | "amount";
type SortDir = "asc" | "desc";

interface FinanceState {
  transactions: Transaction[];
  role: Role;
  searchQuery: string;
  filterCategory: string;
  filterType: string;
  sortField: SortField;
  sortDir: SortDir;
  darkMode: boolean;

  setRole: (r: Role) => void;
  setSearch: (q: string) => void;
  setFilterCategory: (c: string) => void;
  setFilterType: (t: string) => void;
  setSort: (field: SortField) => void;
  toggleDarkMode: () => void;
  addTransaction: (t: Omit<Transaction, "id">) => void;
  editTransaction: (id: string, data: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
}

const loadDark = () => {
  try {
    return localStorage.getItem("fm-dark") === "true";
  } catch {
    return false;
  }
};

export const useFinanceStore = create<FinanceState>((set, get) => ({
  transactions: mockTransactions,
  role: "admin",
  searchQuery: "",
  filterCategory: "all",
  filterType: "all",
  sortField: "date",
  sortDir: "desc",
  darkMode: loadDark(),

  setRole: (role) => set({ role }),
  setSearch: (searchQuery) => set({ searchQuery }),
  setFilterCategory: (filterCategory) => set({ filterCategory }),
  setFilterType: (filterType) => set({ filterType }),
  setSort: (field) => {
    const state = get();
    if (state.sortField === field) {
      set({ sortDir: state.sortDir === "asc" ? "desc" : "asc" });
    } else {
      set({ sortField: field, sortDir: "desc" });
    }
  },
  toggleDarkMode: () => {
    const next = !get().darkMode;
    localStorage.setItem("fm-dark", String(next));
    set({ darkMode: next });
  },
  addTransaction: (data) => {
    const id = "t" + Date.now();
    set((s) => ({ transactions: [{ ...data, id }, ...s.transactions] }));
  },
  editTransaction: (id, data) =>
    set((s) => ({
      transactions: s.transactions.map((t) => (t.id === id ? { ...data, id } : t)),
    })),
  deleteTransaction: (id) =>
    set((s) => ({ transactions: s.transactions.filter((t) => t.id !== id) })),
}));

// derived selector
export function useFilteredTransactions() {
  const { transactions, searchQuery, filterCategory, filterType, sortField, sortDir } =
    useFinanceStore();

  let result = [...transactions];

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    result = result.filter((t) => t.description.toLowerCase().includes(q));
  }
  if (filterCategory !== "all") {
    result = result.filter((t) => t.category === filterCategory);
  }
  if (filterType !== "all") {
    result = result.filter((t) => t.type === filterType);
  }

  result.sort((a, b) => {
    let cmp = 0;
    if (sortField === "date") cmp = a.date.localeCompare(b.date);
    else cmp = a.amount - b.amount;
    return sortDir === "asc" ? cmp : -cmp;
  });

  return result;
}
