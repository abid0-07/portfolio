"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { mobilePrimaryHrefs, navItems } from "@/config/nav";
import { portfolioConfig } from "@/config/portfolio.config";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

export default function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const tabs = navItems.filter((i) => mobilePrimaryHrefs.includes(i.href));
  // The "Menu" tab is highlighted when the current page lives in the sheet.
  const onSecondaryPage = !tabs.some((t) => isActive(pathname, t.href));

  // Close the sheet whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock background scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    const menuBtn = menuBtnRef.current;
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      menuBtn?.focus();
    };
  }, [open]);

  return (
    <>
      {/* ---------- Bottom tab bar ---------- */}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-50 sm:hidden"
      >
        <div className="mx-3 mb-[max(0.75rem,env(safe-area-inset-bottom))] rounded-2xl border border-black/5 bg-white/80 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:border-white/10 dark:bg-neutral-900/80">
          <ul className="grid grid-cols-5">
            {tabs.map(({ title, href, icon: Icon }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className="mobile-nav-button relative flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium"
                  >
                    {active && (
                      <motion.span
                        layoutId="mobile-nav-pill"
                        className="absolute inset-x-2 inset-y-1.5 rounded-xl bg-[hsl(var(--primary-sky)/0.1)]"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <Icon
                      className={cn(
                        "relative h-5 w-5",
                        active ? "text-primary-sky" : "text-muted-foreground"
                      )}
                      strokeWidth={active ? 2.4 : 2}
                    />
                    <span
                      className={cn(
                        "relative",
                        active ? "text-primary-sky" : "text-muted-foreground"
                      )}
                    >
                      {title}
                    </span>
                  </Link>
                </li>
              );
            })}
            <li>
              <button
                ref={menuBtnRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="mobile-nav-button relative flex h-16 w-full flex-col items-center justify-center gap-1 text-[11px] font-medium"
              >
                {onSecondaryPage && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    className="absolute inset-x-2 inset-y-1.5 rounded-xl bg-[hsl(var(--primary-sky)/0.1)]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <LayoutGrid
                  className={cn(
                    "relative h-5 w-5",
                    onSecondaryPage ? "text-primary-sky" : "text-muted-foreground"
                  )}
                />
                <span
                  className={cn(
                    "relative",
                    onSecondaryPage ? "text-primary-sky" : "text-muted-foreground"
                  )}
                >
                  Menu
                </span>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* ---------- Menu bottom sheet ---------- */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[60] sm:hidden">
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-menu-title"
              className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-3xl bg-background pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 100 || info.velocity.y > 500) setOpen(false);
              }}
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-3">
                <span className="h-1.5 w-10 rounded-full bg-muted-foreground/30" />
              </div>

              <div className="flex items-center justify-between px-5 pb-2 pt-3">
                <div>
                  <p
                    id="mobile-menu-title"
                    className="font-outfit text-lg font-bold text-primary"
                  >
                    {portfolioConfig.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {portfolioConfig.title}
                  </p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="mobile-nav-button flex h-11 w-11 items-center justify-center rounded-full bg-muted text-primary"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="grid grid-cols-2 gap-2 px-4 pt-2">
                {navItems.map(({ title, href, icon: Icon }) => {
                  const active = isActive(pathname, href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "mobile-nav-button flex h-14 items-center gap-3 rounded-2xl border px-4 text-sm font-medium transition-colors",
                          active
                            ? "border-primary-sky bg-[hsl(var(--primary-sky)/0.1)] text-primary-sky"
                            : "border-transparent bg-muted/60 text-primary active:bg-muted"
                        )}
                      >
                        <Icon className="h-5 w-5 shrink-0" />
                        <span className="truncate">{title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
