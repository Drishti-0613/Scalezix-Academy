import {
  LayoutDashboard,
  BookOpen,
  Users,
  Settings,
  Palette,
} from "lucide-react";
import { NavItem } from "@/types";

export const siteConfig = {
  name: "Scalezix Academy",
  description: "A modern, responsive, and accessible learning platform.",
  url: "https://scalezix.com",
  ogImage: "https://scalezix.com/og.jpg",
  links: {
    github: "https://github.com/your-repo/scalezix-academy",
  },
};

export const sidebarNav: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["Student", "Instructor", "Admin", "Super Admin"],
  },
  {
    title: "My Courses",
    href: "/dashboard/courses",
    icon: BookOpen,
    roles: ["Student", "Instructor"],
    disabled: true,
  },
  {
    title: "User Management",
    href: "/dashboard/users",
    icon: Users,
    roles: ["Admin", "Super Admin"],
    disabled: true,
  },
  {
    title: "Theme Customizer",
    href: "/dashboard/admin/theme-customization",
    icon: Palette,
    roles: ["Admin", "Super Admin"],
  },
  {
    title: "Platform Settings",
    href: "/dashboard/settings",
    icon: Settings,
    roles: ["Super Admin"],
    disabled: true,
  },
];
