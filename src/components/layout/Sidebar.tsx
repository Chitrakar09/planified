import type { NavItem } from "../../utils/types/uiTypes";
import { Logo } from "./Logo";
import { NavLink } from "react-router";
import {
  AlertCircle,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  LayoutDashboard,
  ListChecks,
  Settings,
} from "lucide-react";

export const mainNavItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, route: "" },
  { id: "all-tasks", label: "All Tasks", icon: ListChecks, route: "all" },
  { id: "today", label: "Today", icon: CalendarDays, route: "today" },
  { id: "upcoming", label: "Upcoming", icon: CalendarClock, route: "upcoming" },
  { id: "overdue", label: "Overdue", icon: AlertCircle, route: "overdue" },
  {
    id: "completed",
    label: "Completed",
    icon: CheckCircle2,
    route: "completed",
  },
];

export const settingsNavItem: NavItem = {
  id: "settings",
  label: "Settings",
  icon: Settings,
  route: "settings",
};

// use on later updates
// const quickFilters = [
//   { label: "Todo", dot: "bg-todo" },
//   { label: "Ongoing", dot: "bg-ongoing" },
//   { label: "Completed", dot: "bg-done" },
// ];

function SidebarLink({ item }: { item: NavItem;}) {
  const Icon = item.icon;
  return (
    <NavLink
      to={`/${item.route}`}
      className={({ isActive }) =>
        `flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/20 ${
          isActive
            ? "bg-tint text-brand"
            : item.id === "settings"
              ? "text-muted hover:bg-tint hover:text-ink"
              : "text-muted hover:ring-2 hover:ring-brand/40 hover:text-ink"
        }`
      }
    >
      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
      {item.label}
    </NavLink>
  );
}
/* 
 ? "bg-tint text-brand"
          : item.id === "settings"
            ? "text-muted hover:bg-tint hover:text-ink"
            : "text-muted hover:ring-2 hover:ring-brand/40 hover:text-ink",

*/
/** Desktop sidebar (lg and up). Hidden on smaller screens, where MobileNav is used. */
export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-line bg-white lg:flex">
      <div className="px-5 py-5">
        <Logo />
      </div>

      <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3 py-1">
        <ul className="space-y-1">
          {mainNavItems.map((item) => (
            <li key={item.id}>
              <SidebarLink item={item} />
            </li>
          ))}
        </ul>

        {/* option for quick filters */}
        {/* 
        <div className="mt-5 border-t border-line pt-5">
          <p className="px-3 text-xs font-medium text-muted">Quick filters</p>
          <ul className="mt-2 space-y-1">
            {quickFilters.map((filter) => (
              <li key={filter.label}>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-tint hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                >
                  <span
                    className={cn("h-2.5 w-2.5 rounded-full", filter.dot)}
                    aria-hidden="true"
                  />
                  {filter.label}
                </button>
              </li>
            ))}
          </ul>
        </div> */}
      </nav>

      <div className="space-y-3 border-t border-line p-1">
        <SidebarLink item={settingsNavItem} />
      </div>
    </aside>
  );
}
