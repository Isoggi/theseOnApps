import { Outlet } from "react-router";
import { NavbarComponent, FooterComponent } from "../components";
import type { ClassProps } from "../types";

export function RootLayout({ className }: ClassProps) {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-content">
      <NavbarComponent className={className} />

      <div className="flex flex-1 flex-col">
        <div className="p-8">
          <Outlet />
        </div>
      </div>
      <FooterComponent />
    </div>
  );
}
