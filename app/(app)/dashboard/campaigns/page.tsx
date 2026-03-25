import Link from "next/link";

import { CampaignList } from "@/components/campaigns/campaign-list";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function CampaignsPage() {
  const user = await requireUser();
  const campaigns = await db.campaign.findMany({
    where: { userId: user.id },
    include: {
      _count: {
        select: {
          emailEvents: true,
          generatedEmails: true,
        },
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Campaigns"
        description="Create the campaign context that powers AI generation, sending, and analytics."
        action={
          <Button asChild>
            <Link href="/dashboard/campaigns/new">New campaign</Link>
          </Button>
        }
      />
      {campaigns.length ? (
        <CampaignList campaigns={campaigns} />
      ) : (
        <EmptyState title="No campaigns yet" description="Create your first campaign to generate drafts and run sends." ctaLabel="Create campaign" ctaHref="/dashboard/campaigns/new" />
      )}
    </div>
  );
}
