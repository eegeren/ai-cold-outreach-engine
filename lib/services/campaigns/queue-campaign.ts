import { CampaignStatus } from "@/generated/prisma/client";
import { db } from "@/lib/db";

export async function queueCampaign(userId: string, campaignId: string) {
  const campaign = await db.campaign.findFirstOrThrow({
    where: { id: campaignId, userId },
  });

  return db.campaign.update({
    where: { id: campaign.id },
    data: {
      status: CampaignStatus.SCHEDULED,
      scheduledFor: new Date(),
    },
  });
}
