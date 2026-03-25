import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-[radial-gradient(circle_at_top_left,_rgba(236,154,41,0.24),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(33,124,88,0.18),_transparent_22%),linear-gradient(140deg,_#132238,_#18304c_55%,_#28496b)] px-6 py-16 text-white shadow-[0_40px_120px_-60px_rgba(15,23,42,0.95)] sm:px-10 lg:px-14">
      <div className="premium-grid absolute inset-0 opacity-20" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.05),transparent)]" />
      <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur">
            <Sparkles className="size-4 text-amber-300" />
            Founder-grade personalization, without founder-grade manual work
          </div>
          <div className="space-y-5">
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
              Turn raw lead lists into cold outreach that feels specific, premium, and hard to ignore.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              SignalStack is the AI cold outreach engine for lean SaaS teams. Import leads, define a campaign,
              generate tailored emails, run sends, and learn from real reply data in one workspace.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Badge className="border-white/15 bg-white/10 text-white">Database-backed dashboard</Badge>
            <Badge className="border-white/15 bg-white/10 text-white">Mock-safe demo mode</Badge>
            <Badge className="border-white/15 bg-white/10 text-white">Operator-friendly workflow</Badge>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-amber-400 text-slate-950 hover:bg-amber-300">
              <Link href="/register">
                Start Free
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10">
              <Link href="/login">View Demo Workspace</Link>
            </Button>
          </div>
        </div>
        <div className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-white/8 p-5 backdrop-blur">
          <div className="rounded-2xl bg-white p-4 text-slate-900">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Personalization score</p>
              <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">92%</span>
            </div>
            <p className="text-sm leading-6 text-slate-700">
              Hi Maya, noticed Northstar Ops is hiring across growth. That usually means outbound volume is rising
              faster than personalization can keep up.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
              <p className="text-sm text-slate-300">Reply rate</p>
              <p className="mt-2 text-3xl font-semibold">18.4%</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
              <p className="text-sm text-slate-300">Qualified leads</p>
              <p className="mt-2 text-3xl font-semibold">34</p>
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-[#0c1828]/70 p-4">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Live workflow</span>
              <span className="font-mono text-xs">LEADS → AI → SEND → LEARN</span>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {["Import", "Draft", "Send", "Optimize"].map((step, index) => (
                <div key={step} className="rounded-2xl bg-white/7 px-3 py-4 text-center">
                  <p className="text-xs text-slate-400">0{index + 1}</p>
                  <p className="mt-1 text-sm font-medium text-white">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
