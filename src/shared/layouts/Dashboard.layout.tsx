import { Outlet } from "react-router";
import { SideBarComponent } from "../components";

export function DashboardLayout() {
  return (
    <div className="flex flex-1">
      <SideBarComponent />
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
