import { SectionHeader } from "@/components/shared/section-header";

const steps = [
  ["Import leads", "Upload CSVs or add leads manually, then segment by status and source."],
  ["Build the campaign", "Define your product, offer, CTA, and outreach angle in one place."],
  ["Generate drafts", "Use AI or mock mode to create lead-specific cold emails instantly."],
  ["Send and learn", "Run campaigns and monitor replies, opens, and clicks from one dashboard."],
];

export function Workflow() {
  return (
    <section className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
      <SectionHeader
        eyebrow="Workflow"
        title="Built like an operator console"
        description="A minimal path from lead data to campaign decisions, without duct-taping five tools together."
      />
      <div className="grid gap-4">
        {steps.map(([title, description], index) => (
          <div key={title} className="grid gap-4 rounded-3xl border border-slate-200 bg-white/88 p-5 shadow-sm sm:grid-cols-[80px_1fr] sm:items-start">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-[#132238] text-lg font-semibold text-white">{index + 1}</div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
              <p className="text-sm leading-6 text-slate-600">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
