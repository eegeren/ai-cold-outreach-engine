import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const items = [
  ["Does it work without OpenAI or Resend configured?", "Yes. The app falls back to mock AI generation and mock email sending automatically."],
  ["Can I import leads from a CSV?", "Yes. The dashboard includes CSV parsing plus a manual lead form for faster cleanup."],
  ["Is this meant for enterprise sending volume?", "No. This MVP is optimized for startup outreach workflows and believable product demos."],
  ["Are the dashboard metrics backed by a real database?", "Yes. The MVP uses Prisma models, seeded data, and real route wiring for campaigns, leads, and send events."],
];

export function FAQ() {
  return (
    <section className="space-y-8">
      <SectionHeader eyebrow="FAQ" title="Practical answers" description="The product is intentionally small, so the edge cases stay understandable." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map(([title, description]) => (
          <Card key={title} className="bg-white/88">
            <CardHeader>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm leading-6 text-slate-600">{description}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
