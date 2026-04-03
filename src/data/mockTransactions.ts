export type Transaction = {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: "income" | "expense";
};

export const categories = [
  "Food",
  "Shopping",
  "Salary",
  "Freelance",
  "Travel",
  "Bills",
  "Investment",
] as const;

export const mockTransactions: Transaction[] = [
  { id: "t1", date: "2025-03-01", description: "Monthly Salary", category: "Salary", amount: 5200, type: "income" },
  { id: "t2", date: "2025-03-02", description: "Grocery run at Walmart", category: "Food", amount: 87.5, type: "expense" },
  { id: "t3", date: "2025-03-03", description: "Freelance web project", category: "Freelance", amount: 1200, type: "income" },
  { id: "t4", date: "2025-03-05", description: "Electric bill payment", category: "Bills", amount: 145, type: "expense" },
  { id: "t5", date: "2025-03-06", description: "Amazon purchase", category: "Shopping", amount: 64.99, type: "expense" },
  { id: "t6", date: "2025-03-08", description: "Flight to Denver", category: "Travel", amount: 320, type: "expense" },
  { id: "t7", date: "2025-03-10", description: "Stock dividends", category: "Investment", amount: 180, type: "income" },
  { id: "t8", date: "2025-03-12", description: "Dinner with friends", category: "Food", amount: 56.8, type: "expense" },
  { id: "t9", date: "2025-03-14", description: "Internet bill", category: "Bills", amount: 79.99, type: "expense" },
  { id: "t10", date: "2025-03-16", description: "New sneakers", category: "Shopping", amount: 129.99, type: "expense" },
  { id: "t11", date: "2025-03-18", description: "Freelance design gig", category: "Freelance", amount: 800, type: "income" },
  { id: "t12", date: "2025-03-20", description: "Uber rides", category: "Travel", amount: 42, type: "expense" },
  { id: "t13", date: "2025-03-22", description: "Coffee and snacks", category: "Food", amount: 23.4, type: "expense" },
  { id: "t14", date: "2025-03-25", description: "Mutual fund deposit", category: "Investment", amount: 500, type: "income" },
  { id: "t15", date: "2025-03-28", description: "Phone bill", category: "Bills", amount: 55, type: "expense" },
];

export const balanceTrendData = [
  { month: "Oct", balance: 8200 },
  { month: "Nov", balance: 9100 },
  { month: "Dec", balance: 8700 },
  { month: "Jan", balance: 9500 },
  { month: "Feb", balance: 10200 },
  { month: "Mar", balance: 11076 },
];
