import { CampaignStatus, LeadStatus } from "@/generated/prisma/client";
import { db } from "@/lib/db";

export async function getDashboardSnapshot(userId: string) {
  const [recentLeads, recentCampaigns, emailEvents, totalLeads, totalCampaigns, activeCampaigns, pendingCampaignLeads] =
    await Promise.all([
      db.lead.findMany({
        where: { userId },
        orderBy: [{ lastContactedAt: "desc" }, { createdAt: "desc" }],
        take: 6,
      }),
      db.campaign.findMany({
        where: { userId },
        include: {
          _count: {
            select: {
              emailEvents: true,
              generatedEmails: true,
              campaignLeads: true,
            },
          },
        },
        orderBy: { updatedAt: "desc" },
        take: 4,
      }),
      db.emailEvent.findMany({
        where: { userId },
        include: {
          lead: true,
          campaign: true,
        },
        orderBy: { createdAt: "desc" },
        take: 8,
      }),
      db.lead.count({ where: { userId } }),
      db.campaign.count({ where: { userId } }),
      db.campaign.count({ where: { userId, status: { in: [CampaignStatus.RUNNING, CampaignStatus.SCHEDULED] } } }),
      db.campaignLead.count({ where: { campaign: { userId }, status: "PENDING" } }),
    ]);

  const emailsSent = emailEvents.length;
  const openedCount = emailEvents.filter((event) => event.opened).length;
  const repliedCount = emailEvents.filter((event) => event.replied).length;
  const clickedCount = emailEvents.filter((event) => event.clicked).length;
  const qualifiedLeads = recentLeads.filter((lead) => lead.status === LeadStatus.QUALIFIED).length;

  const metrics = {
    totalLeads,
    totalCampaigns,
    activeCampaigns,
    emailsSent,
    openRate: emailsSent ? (openedCount / emailsSent) * 100 : 0,
    replyRate: emailsSent ? (repliedCount / emailsSent) * 100 : 0,
    clickRate: emailsSent ? (clickedCount / emailsSent) * 100 : 0,
    qualifiedLeads,
    pendingCampaignLeads,
  };

  const chartData = recentCampaigns
    .slice()
    .reverse()
    .map((campaign) => {
      const sends = campaign._count.emailEvents;
      const replies = emailEvents.filter((event) => event.campaignId === campaign.id && event.replied).length;
      return {
        name: campaign.name.replace(" Outreach", "").replace(" Personalization Sprint", ""),
        sent: sends,
        replies,
      };
    });

  const suggestions = [
    metrics.openRate < 45
      ? "Open rate is under target. Tighten subject lines and make the first 5 words more specific to the account."
      : "Open rate is healthy. Preserve subject-line specificity and improve the first CTA instead of rewriting everything.",
    metrics.replyRate < 15
      ? "Reply rate suggests the ask is still too expensive. Test softer CTAs that offer ideas before asking for a call."
      : "Reply rate is strong enough to start segmenting by tone, audience, and offer to find the winning combination.",
    pendingCampaignLeads > 0
      ? `There are ${pendingCampaignLeads} queued leads without a send yet. The next leverage point is execution, not more list building.`
      : "The queue is moving. Use the next campaign to test a sharper angle rather than simply increasing volume.",
  ];

  return {
    metrics,
    recentLeads,
    recentCampaigns,
    recentEvents: emailEvents,
    chartData,
    suggestions,
  };
}
