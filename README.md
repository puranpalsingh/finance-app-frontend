# Finance Frontend

A modern, feature-rich finance dashboard application built with React, TypeScript, and Tailwind CSS.

## Features

- 📊 **Interactive Dashboard** - Visualize your financial data with charts and analytics
- 💰 **Transaction Management** - Add, track, and manage your income and expenses
- 🎨 **Dark Mode Support** - Toggle between light and dark themes
- 📈 **Financial Insights** - Get actionable insights about your spending patterns
- 🎯 **Expense Tracking** - Categorize and monitor your expenses efficiently
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom components
- **State Management**: Zustand (useFinanceStore)
- **Routing**: React Router
- **Data Fetching**: TanStack React Query
- **Icons**: Lucide React
- **UI Components**: shadcn/ui
- **Animations**: Tailwind CSS Animate
- **Build Tool**: Vite
- **Linting**: ESLint

## Project Structure

```
src/
├── components/
│   ├── dashboard/          # Dashboard-specific components
│   │   ├── AddTransactionModal.tsx
│   │   ├── AppSidebar.tsx
│   │   ├── Charts.tsx
│   │   ├── Insights.tsx
│   │   ├── Navbar.tsx
│   │   ├── SummaryCard.tsx
│   │   └── TransactionsTable.tsx
│   ├── ui/                 # Reusable UI components
│   └── NavLink.tsx
├── pages/
│   └── Index.tsx           # Main dashboard page
├── store/
│   └── useFinanceStore.ts  # Global state management
├── data/
│   └── mockTransactions.ts # Mock transaction data
├── hooks/
│   └── use-mobile.ts       # Mobile detection hook
├── lib/
│   └── utils.ts            # Utility functions
├── App.tsx                 # App root component
├── main.tsx                # Entry point
├── index.css               # Global styles
└── App.css                 # App styles
```

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/puranpalsingh/finance-app-frontend.git
   cd finance-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview the production build**
   ```bash
   npm run preview
   ```

## Development

### Available Scripts

- `npm run dev` - Start development server (http://localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint to check code quality
- `npm run type-check` - Run TypeScript compiler check

### Environment Setup

The project uses path aliases for cleaner imports:
- `@/components` - Components directory
- `@/pages` - Pages directory
- `@/store` - State management
- `@/data` - Data files
- `@/hooks` - Custom hooks
- `@/lib` - Utility functions

## Key Components

### Dashboard (`pages/Index.tsx`)
The main dashboard page that displays:
- Summary cards showing total income, expenses, and balance
- Interactive charts for balance and spending visualization
- Transaction history table
- Financial insights section

### Store (`store/useFinanceStore.ts`)
Zustand store managing global state:
- Transactions list
- Dark mode toggle
- User preferences

### UI Components (`components/ui/`)
Pre-built shadcn/ui components including:
- Buttons, Cards, Dialogs
- Tables, Forms, Modals
- Navigation components
- And many more...

## Styling

The project uses:
- **Tailwind CSS** for utility-first styling
- **CSS Variables** for theming (light/dark mode)
- **Custom color palette** for charts and UI
- **Responsive breakpoints** for mobile-first design

### Color Scheme
- Primary: Teal (#2a8a7a)
- Secondary: Light gray
- Accent: Teal light
- Destructive: Red
- Income: Green
- Expense: Red

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- Code splitting with Vite
- CSS minification disabled to prevent Lightning CSS issues with nested functions
- Image optimization through Vite
- React Query for efficient data fetching

## Known Issues & Workarounds

- CSS minification is disabled due to Lightning CSS parser issues with nested function syntax in dependencies. This is a temporary workaround and the build output is still production-ready.

## Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

