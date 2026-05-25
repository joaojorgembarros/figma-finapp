import { Outlet } from "react-router";
import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";

export function MainLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Sidebar />
      <div className="pb-20 md:pb-0">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}
