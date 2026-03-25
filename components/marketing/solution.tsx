import { ArrowRight, Brain, Database, LineChart, Send } from "lucide-react";

import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const pillars = [
  {
    icon: Database,
    title: "A clean lead system",
    description: "Bring research, notes, tags, and lifecycle status into one place instead of managing list drift.",
  },
  {
    icon: Brain,
    title: "AI generation from campaign context",
    description: "Generate drafts from your positioning, offer, CTA, and lead context so the email has a reason to exist.",
  },
  {
    icon: Send,
    title: "Campaign execution with mock-safe fallback",
    description: "Ship real sends when credentials exist, or stay fully demoable in mock mode while building.",
  },
  {
    icon: LineChart,
    title: "A visible learning loop",
    description: "Track performance across campaigns and tighten subject lines, CTAs, and audience targeting with signal.",
  },
];

export function Solution() {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <Card className="overflow-hidden border-[#132238] bg-[#132238] text-white">
        <CardHeader className="pb-4">
          <Badge className="w-fit border-white/15 bg-white/10 text-white">Solution</Badge>
          <CardTitle className="max-w-lg text-3xl text-white sm:text-4xl">
            One operating layer for lead data, messaging, sending, and feedback.
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-sm leading-7 text-slate-300">
          <p>
            SignalStack is designed for the team that wants outbound to feel intentional instead of stitched together.
            You define the strategy once, let AI handle the first draft, and keep the system tight enough to actually
            learn from it.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Premium startup UX without a heavyweight stack",
              "Real database-backed dashboard with believable demo data",
              "Responsive workspace built for operators, not screenshots",
              "Straight path from imported list to reply data",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <ArrowRight className="mt-1 size-4 shrink-0 text-amber-300" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <div className="space-y-4">
        <SectionHeader
          eyebrow="Why It Works"
          title="The product stays narrow enough to be useful"
          description="Instead of pretending to be a full sales platform, the MVP focuses on the parts that make outbound feel real: context, writing, execution, and visible performance."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {pillars.map((pillar) => (
            <Card key={pillar.title} className="bg-white/78">
              <CardHeader>
                <div className="flex size-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <pillar.icon className="size-5" />
                </div>
                <CardTitle className="pt-4">{pillar.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0 text-sm leading-6 text-slate-600">{pillar.description}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
