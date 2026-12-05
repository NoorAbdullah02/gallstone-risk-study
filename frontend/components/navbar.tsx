"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Activity, LayoutDashboard, Stethoscope } from "lucide-react";
import { GithubIcon } from "@/components/icons/github";
import { ThemeToggle } from "@/components/theme-toggle";
import { REPO_URL } from "@/lib/site";

const links = [
  { href: "/", label: "Overview", icon: Activity },
  { href: "/dashboard", label: "Results", icon: LayoutDashboard },
  { href: "/predict", label: "Risk Predictor", icon: Stethoscope },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-5 sm:py-3.5">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Stethoscope className="h-4.5 w-4.5" />
          </span>
          <span className="whitespace-nowrap text-[13px] leading-tight sm:text-base">Gallstone Risk Study</span>
        </Link>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <nav className="flex items-center gap-0.5 rounded-xl bg-muted p-0.5 sm:gap-1 sm:p-1">
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium transition-colors sm:px-3",
                  active
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
            })}
          </nav>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Source code on GitHub"
            title="Source code on GitHub"
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground sm:h-9 sm:w-9",
              "transition-colors hover:bg-muted hover:text-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            )}
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
