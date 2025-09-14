"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserNav } from "@/components/dashboard/user-nav";
import { usePathname } from "next/navigation";
import { sidebarNav } from "@/config/site";

export function DashboardHeader() {
  const pathname = usePathname();
  const currentNavItem = sidebarNav.find(item => item.href === pathname);
  const pageTitle = currentNavItem ? currentNavItem.title : "Dashboard";

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <div className="flex w-full items-center gap-4">
        <h1 className="text-xl font-semibold">{pageTitle}</h1>
        <div className="ml-auto flex items-center gap-4">
          <UserNav />
        </div>
      </div>
    </header>
  );
}
