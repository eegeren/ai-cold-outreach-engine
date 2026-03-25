import Link from "next/link";
import { Check } from "lucide-react";

import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Pricing() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Pricing"
        title="Simple for an MVP, credible for a SaaS"
        description="One plan, no pricing maze. Enough surface area for a serious product demo and an early customer conversation."
        align="center"
      />
      <Card className="mx-auto max-w-4xl overflow-hidden border-[#132238] bg-[#132238] text-white">
        <CardHeader className="border-b border-white/10 pb-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-amber-300">Launch</p>
          <CardTitle className="text-4xl text-white">
            $49<span className="text-base font-normal text-slate-400">/month</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 py-6 md:grid-cols-[1fr_auto] md:items-end">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="grid gap-3 text-sm text-slate-300">
              {[
                "Unlimited leads",
                "AI email generation with mock fallback",
                "Campaign builder and analytics",
                "Resend integration when configured",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <Check className="size-4 text-amber-300" />
                  {item}
                </div>
              ))}
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm leading-6 text-slate-300">
              <p className="font-medium text-white">Ideal for</p>
              <p className="mt-2">
                Early SaaS teams, agencies, and founder-led sales motions that need an outbound MVP with credible
                workflow, data, and polish.
              </p>
            </div>
          </div>
          <Button asChild size="lg" className="bg-amber-400 text-slate-950 hover:bg-amber-300">
            <Link href="/register">Start Free</Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
