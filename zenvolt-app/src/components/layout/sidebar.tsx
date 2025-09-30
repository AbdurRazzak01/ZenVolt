// src/components/layout/sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Building2,
  Bot,
  Swords,
  Award,
  Coins,
  Settings,
  ChevronLeft,
} from "lucide-react";
import { useUI } from "@/store/ui";
import { Button } from "@/components/ui/button";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import clsx from "clsx";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

const NAV: NavItem[] = [
  { label: "Driver", href: "/", icon: LayoutDashboard },
  { label: "Organization", href: "/org", icon: Building2 },
  { label: "AI Coach", href: "/coach", icon: Bot },
  { label: "AI Council", href: "/council", icon: Swords },
  { label: "Rewards", href: "/rewards", icon: Coins },
  { label: "Badges", href: "/badges", icon: Award },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar } = useUI();

  return (
    <TooltipProvider>
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 260 : 72 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="h-screen sticky top-0 border-r bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      >
        <div className="h-14 flex items-center justify-between pl-3 pr-2">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="h-7 w-7 rounded-lg bg-emerald-500" />
            {sidebarOpen && (
              <span className="font-semibold truncate">ZenVolt</span>
            )}
          </div>
          <Button
            variant="ghost"
            className="h-8 w-8 p-0"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
            title="Toggle sidebar (⌘B)"
          >
            <ChevronLeft
              className={clsx(
                "h-4 w-4 transition-transform",
                sidebarOpen ? "" : "rotate-180"
              )}
            />
          </Button>
        </div>

        <nav className="px-2 py-2 space-y-1">
          {NAV.map(({ label, href, icon: Icon }) => {
            const active = pathname === href;
            const base = "flex items-center gap-3 rounded-md px-2 py-2 text-sm";
            const styles = active
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "hover:bg-muted";
            const item = (
              <Link key={href} href={href} className={`${base} ${styles}`}>
                <Icon className="h-4 w-4 shrink-0" />
                {sidebarOpen && <span className="truncate">{label}</span>}
              </Link>
            );

            return sidebarOpen ? (
              <div key={href}>{item}</div>
            ) : (
              <Tooltip key={href}>
                <TooltipTrigger asChild>{item}</TooltipTrigger>
                <TooltipContent side="right">{label}</TooltipContent>
              </Tooltip>
            );
          })}
        </nav>

        {/* footer area */}
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t">
          {sidebarOpen ? (
            <div className="text-xs text-muted-foreground">
              TRON Nile • v0.1
            </div>
          ) : (
            <div className="text-[10px] text-muted-foreground text-center">Nile</div>
          )}
        </div>
      </motion.aside>
    </TooltipProvider>
  );
}
