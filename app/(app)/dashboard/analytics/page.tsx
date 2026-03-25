import { AnalyticsOverview } from "@/components/analytics/analytics-overview";
import { CampaignPerformanceChart } from "@/components/analytics/campaign-performance-chart";
import { ImprovementSuggestions } from "@/components/analytics/improvement-suggestions";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { getDashboardSnapshot } from "@/lib/dashboard-data";
import { formatPercent } from "@/lib/utils";

export default async function AnalyticsPage() {
  const user = await requireUser();
  const snapshot = await getDashboardSnapshot(user.id);

  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" description="Campaign-level engagement metrics, send volume, and plain-language next steps." />
      <AnalyticsOverview
        metrics={{
          totalSends: snapshot.metrics.emailsSent,
          openRate: snapshot.metrics.openRate,
          clickRate: snapshot.metrics.clickRate,
          replyRate: snapshot.metrics.replyRate,
        }}
      />
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <CampaignPerformanceChart data={snapshot.chartData} />
        <ImprovementSuggestions suggestions={snapshot.suggestions} />
      </div>
      <Card className="bg-white/90">
        <CardHeader>
          <CardTitle>What the numbers suggest</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">Open-rate posture</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">{formatPercent(snapshot.metrics.openRate)}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Strong subject lines and sharper audience fit will move this first.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">Click-rate posture</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">{formatPercent(snapshot.metrics.clickRate)}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Clicks suggest whether the body copy makes the next step feel credible.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">Reply-rate posture</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">{formatPercent(snapshot.metrics.replyRate)}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Replies are the core quality metric for this MVP, not raw send volume.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
