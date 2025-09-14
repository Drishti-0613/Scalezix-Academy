"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Palette, ChevronDown } from "lucide-react";

import { useUser } from "@/hooks/use-user";
import { cn } from "@/lib/utils";
import { sidebarNav } from "@/config/site";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "../ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState, useEffect } from "react";

export function DashboardSidebar() {
  const pathname = usePathname();
  const { user, logout } = useUser();
  const [openItems, setOpenItems] = useState<string[]>([]);

  useEffect(() => {
    const activeParent = sidebarNav.find(item => item.items && item.items.some(subItem => pathname.startsWith(subItem.href)));
    if (activeParent && !openItems.includes(activeParent.title)) {
      setOpenItems(prev => [...prev, activeParent.title]);
    }
  }, [pathname]);

  if (!user) return null;

  const toggleOpen = (title: string) => {
    setOpenItems(prev =>
      prev.includes(title) ? prev.filter(item => item !== title) : [...prev, title]
    );
  };

  const filteredNav = sidebarNav.filter(item =>
    item.roles.includes(user.role)
  );

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Palette className="h-8 w-8 text-primary" />
          <span className="text-xl font-semibold">Scalezix</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {filteredNav.map((item) =>
            item.items && item.items.length > 0 ? (
              <Collapsible key={item.href} open={openItems.includes(item.title)} onOpenChange={() => toggleOpen(item.title)}>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton
                      variant="ghost"
                      className="w-full justify-start"
                      isActive={pathname.startsWith(item.href)}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                      <ChevronDown className={cn("ml-auto h-4 w-4 transform transition-transform", openItems.includes(item.title) ? "rotate-180" : "")} />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="pl-8 py-1">
                    {item.items.filter(subItem => subItem.roles.includes(user.role)).map((subItem) => (
                      <SidebarMenuItem key={subItem.href} className="mb-1">
                        <Link href={subItem.href} passHref>
                          <SidebarMenuButton
                            asChild
                            variant="ghost"
                            size="sm"
                            className="w-full justify-start"
                            isActive={pathname === subItem.href}
                          >
                           <div>
                              <span>{subItem.title}</span>
                            </div>
                          </SidebarMenuButton>
                        </Link>
                      </SidebarMenuItem>
                    ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.title}
                  >
                    <div>
                      <item.icon />
                      <span>{item.title}</span>
                    </div>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            )
          )}
        </SidebarMenu>
      </SidebarContent>
       <SidebarFooter>
         <Button variant="ghost" onClick={logout}>Logout</Button>
       </SidebarFooter>
    </Sidebar>
  );
}
