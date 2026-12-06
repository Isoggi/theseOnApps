import { Children } from "react";
import type { ClassProps } from "../types";
import { GetMenuRoute } from "../utils";
import { Heading1, SideBarLink, ChevronUp, ChevronDown } from "./ui";

const SideBarComponent = ({ className }: ClassProps) => {
  const menuItems = GetMenuRoute();
  return (
    <aside className="w-full shrink-0 border-b border-border bg-[var(--surface-raised)] p-4 md:min-h-[calc(100vh-9rem)] md:w-60 md:border-r md:border-b-0 md:p-6">
      <Heading1
        title={"Menu"}
        className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-content-muted"
      />
      <nav aria-label="Main menu" className="flex gap-2 md:flex-col">
        {menuItems.map((item, index) => (
          <SideBarLink
            key={index}
            href={item.url}
            displayText={item.displayText}
            className={className}
            isParent={item.isParent}
            children={item.isParent ? item.childrenNode : undefined}
          />
        ))}
      </nav>
    </aside>
  );
};

export default SideBarComponent;
