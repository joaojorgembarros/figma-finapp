import { Link, useLocation } from "react-router";
import { Home, PieChart, Plus, Target, BarChart3 } from "lucide-react";

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Início", path: "/" },
    { icon: PieChart, label: "Orçamento", path: "/budget" },
    { icon: Plus, label: "Adicionar", path: "/add-transaction", isSpecial: true },
    { icon: BarChart3, label: "Gráficos", path: "/insights" },
    { icon: Target, label: "Metas", path: "/goals" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 md:hidden">
      <div className="bg-white/80 backdrop-blur-xl border-t border-slate-200/50 shadow-2xl">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            if (item.isSpecial) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex flex-col items-center justify-center -mt-8"
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xs mt-1 font-medium text-slate-600">
                    {item.label}
                  </span>
                </Link>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center justify-center py-2 px-3 min-w-[60px]"
              >
                <Icon
                  className={`w-6 h-6 transition-colors ${
                    isActive ? "text-blue-600" : "text-slate-400"
                  }`}
                />
                <span
                  className={`text-xs mt-1 font-medium transition-colors ${
                    isActive ? "text-blue-600" : "text-slate-500"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}