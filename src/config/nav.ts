import {
  Award,
  Book,
  Briefcase,
  FolderGit2,
  GraduationCap,
  HomeIcon,
  LightbulbIcon,
  Mail,
  MoreHorizontal,
  User,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

/** Single source of truth for the desktop dock and the mobile nav. */
export const navItems: NavItem[] = [
  { title: "Home", href: "/", icon: HomeIcon },
  { title: "About", href: "/about", icon: User },
  { title: "Skills", href: "/skills", icon: LightbulbIcon },
  { title: "Experience", href: "/experience", icon: Briefcase },
  { title: "Certificates", href: "/certificates", icon: Award },
  { title: "Education", href: "/education", icon: GraduationCap },
  { title: "Research", href: "/research", icon: Book },
  { title: "Projects", href: "/projects", icon: FolderGit2 },
  { title: "Contact", href: "/contact", icon: Mail },
  { title: "More", href: "/more", icon: MoreHorizontal },
];

/** Pages pinned to the mobile bottom bar; everything else lives in the menu sheet. */
export const mobilePrimaryHrefs = ["/", "/experience", "/projects", "/contact"];
