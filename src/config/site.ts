
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Settings,
  Palette,
  ClipboardCheck,
  GraduationCap,
  Video,
  MessageSquare,
  FileText,
  BadgeCheck,
  BarChart,
  User,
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
  },
  {
    title: "Assessments",
    href: "/dashboard/assessments",
    icon: ClipboardCheck,
    roles: ["Instructor"],
    items: [
      {
        title: "Assignments",
        href: "/dashboard/assessments/assignments",
        icon: FileText,
        roles: ["Instructor"],
      },
      {
        title: "Quizzes",
        href: "/dashboard/assessments/quizzes",
        icon: GraduationCap,
        roles: ["Instructor"],
      },
      {
        title: "Question Bank",
        href: "/dashboard/assessments/question-bank",
        icon: ClipboardCheck,
        roles: ["Instructor"],
      },
    ],
  },
  {
    title: "Classes",
    href: "/dashboard/classes",
    icon: Video,
    roles: ["Instructor"],
    items: [
      {
        title: "Live Classes",
        href: "/dashboard/classes/live",
        icon: Video,
        roles: ["Instructor"],
      },
      {
        title: "Recordings",
        href: "/dashboard/classes/recordings",
        icon: Video,
        roles: ["Instructor"],
      },
    ],
  },
  {
    title: "Engagement",
    href: "/dashboard/engagement",
    icon: MessageSquare,
    roles: ["Instructor"],
    items: [
      {
        title: "Discussions",
        href: "/dashboard/engagement/discussions",
        icon: MessageSquare,
        roles: ["Instructor"],
      },
      {
        title: "Resources",
        href: "/dashboard/engagement/resources",
        icon: FileText,
        roles: ["Instructor"],
      },
    ],
  },
   {
    title: "Administration",
    href: "/dashboard/administration",
    icon: Settings,
    roles: ["Instructor"],
    items: [
      {
        title: "Certificates",
        href: "/dashboard/administration/certificates",
        icon: BadgeCheck,
        roles: ["Instructor"],
      },
      {
        title: "Reports",
        href: "/dashboard/administration/reports",
        icon: BarChart,
        roles: ["Instructor"],
      },
    ],
  },
  {
    title: "User Management",
    href: "/dashboard/users",
    icon: Users,
    roles: ["Admin", "Super Admin"],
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
  },
    {
    title: "Profile",
    href: "/dashboard/profile",
    icon: User,
    roles: ["Student", "Instructor", "Admin", "Super Admin"],
  },
];
