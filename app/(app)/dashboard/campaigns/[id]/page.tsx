import { updateCampaign } from "@/actions/campaign-actions";
import { CampaignForm } from "@/components/campaigns/campaign-form";
import { CampaignPreview } from "@/components/campaigns/campaign-preview";
import { SendCampaignButton } from "@/components/campaigns/send-campaign-button";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function CampaignDetailPage(props: PageProps<"/dashboard/campaigns/[id]">) {
  const user = await requireUser();
  const { id } = await props.params;

  const campaign = await db.campaign.findFirstOrThrow({
    where: { id, userId: user.id },
    include: {
      emailEvents: {
        include: { lead: true },
        orderBy: { createdAt: "desc" },
      },
      generatedEmails: {
        include: { lead: true },
        orderBy: { createdAt: "desc" },
        take: 5,
      },
    },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title={campaign.name}
        description={campaign.description || "Campaign detail, live draft samples, and send execution."}
        action={<SendCampaignButton campaignId={campaign.id} />}
      />
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Edit campaign</CardTitle>
          </CardHeader>
          <CardContent>
            <CampaignForm action={updateCampaign.bind(null, campaign.id)} defaults={campaign} submitLabel="Update campaign" />
          </CardContent>
        </Card>
        <div className="space-y-6">
          <CampaignPreview subject={campaign.emailSubject} body={campaign.emailBody} />
          <Card>
            <CardHeader>
              <CardTitle>Generated examples</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {campaign.generatedEmails.map((email) => (
                <div key={email.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="font-medium text-slate-950">{email.lead.firstName} {email.lead.lastName}</p>
                    <Badge>{email.isMock ? "Mock AI" : "OpenAI"}</Badge>
                  </div>
                  <p className="text-sm font-medium text-slate-950">{email.subject}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{email.body}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent sends</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {campaign.emailEvents.map((event) => (
            <div key={event.id} className="flex flex-col gap-2 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-medium text-slate-950">{event.lead.firstName} {event.lead.lastName}</p>
                <p className="text-sm text-slate-500">{event.subject}</p>
              </div>
              <div className="flex gap-2">
                <Badge>{event.provider}</Badge>
                {event.replied ? <Badge className="bg-emerald-50 text-emerald-700">Replied</Badge> : null}
                {event.opened ? <Badge className="bg-sky-50 text-sky-700">Opened</Badge> : null}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
