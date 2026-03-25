import { Brain, Database, Mail, ShieldCheck } from "lucide-react";

import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Database,
    title: "Lead system, not spreadsheet drift",
    description: "Manage contacts, statuses, notes, and CSV imports inside a dashboard built for repeatable outbound.",
  },
  {
    icon: Brain,
    title: "AI that writes from campaign context",
    description: "Generate tailored email drafts using your offer, tone, target audience, and the lead’s context.",
  },
  {
    icon: Mail,
    title: "Real sending or safe mock mode",
    description: "Use Resend when configured. Stay fully operable in mock mode for demos, local development, and testing.",
  },
  {
    icon: ShieldCheck,
    title: "Startup-speed analytics",
    description: "Track sends, opens, clicks, and replies across campaigns with a clear operator view.",
  },
];

export function Features() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Product"
        title="Everything needed to launch an outbound MVP fast"
        description="The product is opinionated around one job: make outbound feel sharper, faster, and easier to operate."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {features.map((feature) => (
          <Card key={feature.title} className="bg-white/85 backdrop-blur">
            <CardHeader>
              <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <feature.icon className="size-5" />
              </div>
              <CardTitle className="pt-4">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm leading-6 text-slate-600">{feature.description}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
