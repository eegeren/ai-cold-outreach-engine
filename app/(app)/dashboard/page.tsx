import Link from "next/link";

import { CampaignPerformanceChart } from "@/components/analytics/campaign-performance-chart";
import { ImprovementSuggestions } from "@/components/analytics/improvement-suggestions";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { LeadTable } from "@/components/leads/lead-table";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { getDashboardSnapshot } from "@/lib/dashboard-data";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await requireUser();
  const snapshot = await getDashboardSnapshot(user.id);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        description="Track pipeline health, recent lead movement, campaign performance, and the next optimization steps from one place."
        action={
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <Link href="/dashboard/leads">Manage Leads</Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard/campaigns/new">New Campaign</Link>
            </Button>
          </div>
        }
      />
      <StatsCards metrics={snapshot.metrics} />
      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <CampaignPerformanceChart data={snapshot.chartData} />
        <ImprovementSuggestions suggestions={snapshot.suggestions} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-950">Recent leads</h2>
              <p className="text-sm text-slate-600">The lead list driving your next sends.</p>
            </div>
            <Button asChild variant="ghost">
              <Link href="/dashboard/leads">View all</Link>
            </Button>
          </div>
          <LeadTable leads={snapshot.recentLeads} />
        </div>
        <div className="space-y-6">
          <Card className="bg-white/90">
            <CardHeader>
              <CardTitle>Campaign pipeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {snapshot.recentCampaigns.map((campaign) => (
                <div key={campaign.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="font-medium text-slate-950">{campaign.name}</p>
                      <p className="text-sm text-slate-600">{campaign.productName || "Product positioning in progress"}</p>
                    </div>
                    <Badge>{campaign.status}</Badge>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                    <span>{campaign._count.emailEvents} sends</span>
                    <span>{campaign._count.generatedEmails} drafts</span>
                    <span>{campaign._count.campaignLeads} assigned leads</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="bg-white/90">
            <CardHeader>
              <CardTitle>Recent send records</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {snapshot.recentEvents.map((event) => (
                <div key={event.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-slate-950">{event.lead.firstName} {event.lead.lastName}</p>
                      <p className="text-sm text-slate-600">{event.campaign?.name || "Unassigned campaign"}</p>
                    </div>
                    <p className="text-xs text-slate-500">{formatDate(event.createdAt)}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge>{event.provider}</Badge>
                    {event.opened ? <Badge className="bg-sky-50 text-sky-700">Opened</Badge> : null}
                    {event.clicked ? <Badge className="bg-amber-50 text-amber-700">Clicked</Badge> : null}
                    {event.replied ? <Badge className="bg-emerald-50 text-emerald-700">Replied</Badge> : null}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
