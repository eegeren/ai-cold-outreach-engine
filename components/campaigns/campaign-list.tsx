import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { CampaignWithCounts } from "@/types";

export function CampaignList({ campaigns }: { campaigns: CampaignWithCounts[] }) {
  return (
    <div className="grid gap-4">
      {campaigns.map((campaign) => (
        <Card key={campaign.id} className="bg-white/90">
          <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <Link href={`/dashboard/campaigns/${campaign.id}`} className="text-lg font-semibold text-slate-950 hover:text-amber-700">
                {campaign.name}
              </Link>
              <p className="text-sm text-slate-600">{campaign.productName} • {campaign.valueProposition}</p>
              <p className="text-xs text-slate-500">Updated {formatDate(campaign.updatedAt)}</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge>{campaign.status}</Badge>
              <Badge className="bg-amber-50 text-amber-700">{campaign._count?.emailEvents || 0} sends</Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
