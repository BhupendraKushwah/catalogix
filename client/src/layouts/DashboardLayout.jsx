import { NavLink, Outlet } from "react-router-dom";
import Loader, { QRSpinner } from "@/components/common/Loader";
const navigation = [
  { label: "Overview", path: "/dashboard" },
  { label: "Categories", path: "/dashboard/categories" },
  { label: "Catalog", path: "/dashboard/catalog" },
];

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-64 shrink-0 border-r border-rose-border bg-surface p-5">
        <h1 className="text-2xl font-bold text-primary">Vyora</h1>

        <nav className="mt-8 space-y-2">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `block rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-text-muted hover:bg-rose-light hover:text-primary"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-6">
        <Loader fullScreen={false} label="Loading your menu" delay={200} />
        <QRSpinner size={20} />
      </main>
    </div>
  );
}

export default DashboardLayout;
