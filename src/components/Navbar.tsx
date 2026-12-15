"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navItems } from "@/config/nav";
import {
  Dock,
  DockIcon,
  DockItem,
  DockLabel,
} from "@/components/animation/DockAnimation";

/** Desktop / tablet dock (≥ 640px). Phones use <MobileNav />. */
const Navbar = () => {
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed left-1/2 top-3 z-50 hidden w-fit -translate-x-1/2 bg-transparent px-5 transition-all duration-300 sm:block",
        hidden ? "-translate-y-[100px] opacity-0" : "translate-y-0 opacity-100"
      )}
    >
      <Dock className="items-end rounded-full pb-3">
        {navItems.map(({ title, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              href={href}
              key={href}
              aria-label={title}
              aria-current={active ? "page" : undefined}
            >
              <DockItem
                className={cn(
                  "aspect-square rounded-full bg-gray-200 dark:bg-neutral-800",
                  active && "border border-primary-sky bg-gray-100"
                )}
              >
                <DockLabel>{title}</DockLabel>
                <DockIcon className={cn(active && "text-primary-sky")}>
                  <Icon className="h-full w-full" />
                </DockIcon>
              </DockItem>
            </Link>
          );
        })}
      </Dock>
    </div>
  );
};

export default Navbar;
