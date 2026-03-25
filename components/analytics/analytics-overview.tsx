import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber, formatPercent } from "@/lib/utils";

type AnalyticsOverviewProps = {
  metrics: {
    totalSends: number;
    openRate: number;
    clickRate: number;
    replyRate: number;
  };
};

export function AnalyticsOverview({ metrics }: AnalyticsOverviewProps) {
  const items = [
    ["Total sends", formatNumber(metrics.totalSends)],
    ["Open rate", formatPercent(metrics.openRate)],
    ["Click rate", formatPercent(metrics.clickRate)],
    ["Reply rate", formatPercent(metrics.replyRate)],
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map(([label, value]) => (
        <Card key={label} className="bg-white/88">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">{label}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold text-slate-950">{value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
