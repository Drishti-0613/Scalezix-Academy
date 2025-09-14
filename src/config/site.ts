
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
  Search,
  BookCopy,
  MonitorPlay,
  BookMarked,
  ShieldCheck,
  DollarSign,
  CreditCard,
  UserCog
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
    title: "Browse Courses",
    href: "/dashboard/courses/browse",
    icon: Search,
    roles: ["Student"],
  },
  {
    title: "Assessments",
    href: "/dashboard/student/assessments",
    icon: ClipboardCheck,
    roles: ["Student"],
    items: [
      {
        title: "Assignments",
        href: "/dashboard/student/assessments/assignments",
        icon: FileText,
        roles: ["Student"],
      },
      {
        title: "Quizzes",
        href: "/dashboard/student/assessments/quizzes",
        icon: GraduationCap,
        roles: ["Student"],
      },
    ],
  },
  {
    title: "Classes",
    href: "/dashboard/student/classes",
    icon: Video,
    roles: ["Student"],
    items: [
      {
        title: "Live Classes",
        href: "/dashboard/student/classes/live",
        icon: Video,
        roles: ["Student"],
      },
      {
        title: "Recordings",
        href: "/dashboard/student/classes/recordings",
        icon: BookCopy,
        roles: ["Student"],
      },
    ],
  },
  {
    title: "Discussions",
    href: "/dashboard/student/discussions",
    icon: MessageSquare,
    roles: ["Student"],
  },
  {
    title: "Certificates",
    href: "/dashboard/student/certificates",
    icon: BadgeCheck,
    roles: ["Student"],
  },
  {
    title: "Resources",
    href: "/dashboard/student/resources",
    icon: FileText,
    roles: ["Student"],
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
    title: "Course Management",
    href: "/dashboard/admin/courses",
    icon: BookMarked,
    roles: ["Admin"],
  },
  {
    title: "Assessments Monitoring",
    href: "/dashboard/admin/assessments",
    icon: ClipboardCheck,
    roles: ["Admin"],
    items: [
        {
            title: "Assignments",
            href: "/dashboard/admin/assessments/assignments",
            icon: FileText,
            roles: ["Admin"],
        },
        {
            title: "Quizzes",
            href: "/dashboard/admin/assessments/quizzes",
            icon: GraduationCap,
            roles: ["Admin"],
        }
    ]
  },
  {
    title: "Classes Monitoring",
    href: "/dashboard/admin/classes",
    icon: MonitorPlay,
    roles: ["Admin"],
    items: [
        {
            title: "Live Classes",
            href: "/dashboard/admin/classes/live",
            icon: Video,
            roles: ["Admin"],
        },
        {
            title: "Recordings",
            href: "/dashboard/admin/classes/recordings",
            icon: BookCopy,
            roles: ["Admin"],
        }
    ]
  },
  {
    title: "Engagement Monitoring",
    href: "/dashboard/admin/engagement",
    icon: MessageSquare,
    roles: ["Admin"],
    items: [
        {
            title: "Discussions",
            href: "/dashboard/admin/engagement/discussions",
            icon: MessageSquare,
            roles: ["Admin"],
        },
        {
            title: "Resources",
            href: "/dashboard/admin/engagement/resources",
            icon: FileText,
            roles: ["Admin"],
        }
    ]
  },
  {
    title: "Platform Administration",
    href: "/dashboard/admin/administration",
    icon: Settings,
    roles: ["Admin"],
    items: [
      {
        title: "Certificates",
        href: "/dashboard/admin/administration/certificates",
        icon: BadgeCheck,
        roles: ["Admin"],
      },
      {
        title: "Reports",
        href: "/dashboard/admin/administration/reports",
        icon: BarChart,
        roles: ["Admin"],
      },
    ],
  },
  {
    title: "Theme Customizer",
    href: "/dashboard/admin/theme-customization",
    icon: Palette,
    roles: ["Admin", "Super Admin"],
  },
    {
    title: "Super Admin",
    href: "/dashboard/super-admin",
    icon: ShieldCheck,
    roles: ["Super Admin"],
    items: [
       {
        title: "Admin Management",
        href: "/dashboard/super-admin/admin-management",
        icon: UserCog,
        roles: ["Super Admin"],
      },
      {
        title: "Platform",
        href: "/dashboard/super-admin/platform",
        icon: Settings,
        roles: ["Super Admin"],
        items: [
           {
            title: "Settings",
            href: "/dashboard/super-admin/platform/settings",
            icon: Settings,
            roles: ["Super Admin"],
          },
          {
            title: "Security",
            href: "/dashboard/super-admin/security",
            icon: ShieldCheck,
            roles: ["Super Admin"],
          },
           {
            title: "Certificates",
            href: "/dashboard/super-admin/platform/certificates",
            icon: BadgeCheck,
            roles: ["Super Admin"],
          },
        ]
      },
      {
        title: "Course Oversight",
        href: "/dashboard/super-admin/course-oversight",
        icon: BookMarked,
        roles: ["Super Admin"],
      },
      {
        title: "Finance",
        href: "/dashboard/super-admin/finance",
        icon: DollarSign,
        roles: ["Super Admin"],
        items: [
           {
            title: "Revenue",
            href: "/dashboard/super-admin/finance/revenue",
            icon: DollarSign,
            roles: ["Super Admin"],
          },
          {
            title: "Billing",
            href: "/dashboard/super-admin/finance/billing",
            icon: CreditCard,
            roles: ["Super Admin"],
          },
          {
            title: "Payments",
            href: "/dashboard/super-admin/finance/payments",
            icon: CreditCard,
            roles: ["Super Admin"],
          },
        ]
      },
      {
        title: "Analytics",
        href: "/dashboard/super-admin/analytics",
        icon: BarChart,
        roles: ["Super Admin"],
      },
    ],
  },
  {
    title: "Profile",
    href: "/dashboard/profile",
    icon: User,
    roles: ["Student", "Instructor", "Admin", "Super Admin"],
  },
];
