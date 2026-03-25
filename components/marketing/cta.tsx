import Link from "next/link";

import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="rounded-[2rem] border border-amber-200 bg-[linear-gradient(135deg,_#fff2d5,_#f5fbf5)] px-8 py-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-700">Ready To Ship</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Launch the workspace, inspect the seeded demo, and keep building from a credible outbound foundation.</h2>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            Sign in, inspect the campaign data, and switch into real-provider mode whenever you wire credentials.
          </p>
        </div>
        <Button asChild size="lg" className="bg-slate-950 text-white hover:bg-slate-800">
          <Link href="/register">Create Account</Link>
        </Button>
      </div>
    </section>
  );
}
