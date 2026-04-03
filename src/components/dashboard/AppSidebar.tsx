import { LayoutDashboard, ArrowLeftRight, Lightbulb, X } from "lucide-react";

const links = [
  { label: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
  { label: "Transactions", icon: ArrowLeftRight, id: "transactions" },
  { label: "Insights", icon: Lightbulb, id: "insights" },
];

interface Props {
  active: string;
  onNavigate: (id: string) => void;
  open: boolean;
  onClose: () => void;
}

export default function AppSidebar({ active, onNavigate, open, onClose }: Props) {
  return (
    <>
      {/* overlay on mobile */}
      {open && (
        <div className="fixed inset-0 bg-foreground/30 z-40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed lg:static top-0 left-0 z-50 h-screen w-60 bg-sidebar-bg flex flex-col transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between px-5 h-16">
          <span className="text-lg font-bold text-primary-foreground tracking-tight">
            FinDash
          </span>
          <button onClick={onClose} className="lg:hidden p-1 rounded hover:bg-sidebar-hover transition-colors">
            <X className="h-5 w-5 text-sidebar-fg" />
          </button>
        </div>

        <nav className="flex-1 px-3 mt-2 space-y-1">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <button
                key={l.id}
                onClick={() => { onNavigate(l.id); onClose(); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-sidebar-hover text-sidebar-active"
                    : "text-sidebar-fg hover:bg-sidebar-hover hover:text-primary-foreground"
                }`}
              >
                <l.icon className="h-4 w-4" />
                {l.label}
              </button>
            );
          })}
        </nav>

        <div className="px-5 py-4 border-t border-sidebar-hover">
          <p className="text-xs text-sidebar-fg">© 2025 FinDash</p>
        </div>
      </aside>
    </>
  );
}
