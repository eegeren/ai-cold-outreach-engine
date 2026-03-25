import { AlertTriangle, Clock3, FileSpreadsheet, MessageSquareOff } from "lucide-react";

import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const painPoints = [
  {
    icon: FileSpreadsheet,
    title: "Lead context lives in scattered tabs",
    description: "Research, notes, statuses, and drafts drift across spreadsheets, docs, and inboxes.",
  },
  {
    icon: MessageSquareOff,
    title: "Generic sequences kill reply quality",
    description: "Teams automate volume first, then wonder why messages sound indistinguishable from everyone else.",
  },
  {
    icon: Clock3,
    title: "Founder-quality personalization does not scale manually",
    description: "The best outbound usually comes from the founder's brain, but that workflow is too slow to repeat.",
  },
  {
    icon: AlertTriangle,
    title: "There is no clean feedback loop",
    description: "Without one operating surface, it is hard to see which lists, offers, and angles actually move replies.",
  },
];

export function Problem() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Problem"
        title="Outbound breaks when the system is fragmented"
        description="Most early-stage teams do not have an outbound engine. They have a pile of tools, a half-updated spreadsheet, and a few messages that worked once."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {painPoints.map((item) => (
          <Card key={item.title} className="border-slate-200/80 bg-white/80">
            <CardHeader>
              <div className="flex size-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-700">
                <item.icon className="size-5" />
              </div>
              <CardTitle className="pt-4">{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm leading-6 text-slate-600">{item.description}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
