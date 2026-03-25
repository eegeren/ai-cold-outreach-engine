"use client";

import Link from "next/link";
import { BarChart3, LayoutDashboard, Megaphone, Settings, Users } from "lucide-react";
import { usePathname } from "next/navigation";

import { dashboardNav } from "@/lib/constants";
import { cn } from "@/lib/utils";

const icons = {
  "/dashboard": LayoutDashboard,
  "/dashboard/leads": Users,
  "/dashboard/campaigns": Megaphone,
  "/dashboard/analytics": BarChart3,
  "/dashboard/settings": Settings,
} as const;

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="rounded-[2rem] border border-slate-200/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(244,248,246,0.92))] p-5 shadow-[0_28px_90px_-54px_rgba(19,34,56,0.55)] backdrop-blur lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-700">SignalStack</p>
        <h2 className="mt-3 text-xl font-semibold tracking-tight text-slate-950">Outbound OS</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Run lead intake, campaign execution, and reply feedback from one operator workspace.
        </p>
      </div>
      <div className="mb-6 rounded-3xl border border-[#132238] bg-[#132238] p-4 text-white">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Pipeline health</p>
        <p className="mt-3 text-3xl font-semibold">Stable</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">Seed data is loaded. You can demo the full outbound flow immediately.</p>
      </div>
      <nav className="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-2">
        {dashboardNav.map((item) => (
          (() => {
            const Icon = icons[item.href as keyof typeof icons] ?? LayoutDashboard;
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-w-fit items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition lg:min-w-0",
                  active
                    ? "bg-[#132238] text-white shadow-[0_14px_40px_-20px_rgba(19,34,56,0.8)]"
                    : "text-slate-600 hover:bg-white hover:text-slate-950",
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })()
        ))}
      </nav>
    </aside>
  );
}
