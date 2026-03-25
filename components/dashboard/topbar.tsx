import { Badge } from "@/components/ui/badge";
import { initialism } from "@/lib/utils";

import { LogoutButton } from "@/components/dashboard/logout-button";

type TopbarProps = {
  user: {
    name?: string | null;
    email?: string | null;
    companyName?: string | null;
  };
};

export function Topbar({ user }: TopbarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-200/80 bg-white/85 p-5 shadow-[0_24px_80px_-48px_rgba(19,34,56,0.45)] backdrop-blur md:flex-row md:items-center md:justify-between">
      <div className="space-y-2">
        <p className="text-sm text-slate-500">Operator workspace</p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950">
          {user.companyName || "Your company"}
        </h1>
        <div className="flex flex-wrap gap-2">
          <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">Demo data loaded</Badge>
          <Badge className="border-amber-200 bg-amber-50 text-amber-800">Premium MVP</Badge>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <p className="font-medium text-slate-950">Daily focus</p>
          <p className="mt-1">Ship sends, not more drafts.</p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-3 py-2">
          <div className="flex size-10 items-center justify-center rounded-full bg-slate-950 text-sm font-semibold text-white">
            {initialism(user.name || user.email || "U")}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-950">{user.name}</p>
            <p className="truncate text-xs text-slate-500">{user.email}</p>
          </div>
        </div>
        <LogoutButton />
      </div>
    </div>
  );
}
