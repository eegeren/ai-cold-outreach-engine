import { CampaignStatus } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import { generatePersonalizedEmail } from "@/lib/services/ai/generate-personalized-email";
import { sendEmail } from "@/lib/services/email/email-sender";

export async function sendCampaign(userId: string, campaignId: string) {
  const campaign = await db.campaign.findFirstOrThrow({
    where: { id: campaignId, userId },
  });

  const leads = await db.lead.findMany({
    where: {
      userId,
      status: {
        in: ["NEW", "CONTACTED"],
      },
    },
    take: 25,
    orderBy: { createdAt: "desc" },
  });

  for (const lead of leads) {
    const generated = await generatePersonalizedEmail({
      userId,
      leadId: lead.id,
      campaignId,
    });

    await sendEmail({
      userId,
      leadId: lead.id,
      campaignId,
      subject: generated.subject,
      body: generated.body,
    });
  }

  return db.campaign.update({
    where: { id: campaign.id },
    data: {
      status: CampaignStatus.COMPLETED,
      sentAt: new Date(),
    },
  });
}
