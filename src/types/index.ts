import type { LucideProps } from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes } from "react";

export type UserRole = "Student" | "Instructor" | "Admin" | "Super Admin" | "Guest";

export type NavItem = {
  title: string;
  href: string;
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
  roles: UserRole[];
  label?: string;
  disabled?: boolean;
  external?: boolean;
  items?: NavItem[];
};
