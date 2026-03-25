import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber, formatPercent } from "@/lib/utils";

type StatsCardsProps = {
  metrics: {
    totalLeads: number;
    totalCampaigns?: number;
    activeCampaigns: number;
    emailsSent: number;
    openRate?: number;
    replyRate: number;
    pendingCampaignLeads?: number;
  };
};

export function StatsCards({ metrics }: StatsCardsProps) {
  const items = [
    {
      label: "Total leads",
      value: formatNumber(metrics.totalLeads),
      detail: `${formatNumber(metrics.pendingCampaignLeads ?? 0)} waiting in queue`,
    },
    {
      label: "Active campaigns",
      value: formatNumber(metrics.activeCampaigns),
      detail: `${formatNumber(metrics.totalCampaigns ?? metrics.activeCampaigns)} total campaigns`,
    },
    {
      label: "Emails sent",
      value: formatNumber(metrics.emailsSent),
      detail: `Open rate ${formatPercent(metrics.openRate ?? 0)}`,
    },
    {
      label: "Reply rate",
      value: formatPercent(metrics.replyRate),
      detail: "Measured from sent records",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <Card key={item.label} className="overflow-hidden bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(245,248,251,0.98))]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">{item.label}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-3xl font-semibold tracking-tight text-slate-950">{item.value}</p>
            <p className="text-sm text-slate-500">{item.detail}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
