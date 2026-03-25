import { createCampaign } from "@/actions/campaign-actions";
import { CampaignForm } from "@/components/campaigns/campaign-form";
import { CampaignPreview } from "@/components/campaigns/campaign-preview";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewCampaignPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="New campaign" description="Define the message, offer, and context the generation system should use." />
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <CardHeader>
            <CardTitle>Campaign setup</CardTitle>
          </CardHeader>
          <CardContent>
            <CampaignForm action={createCampaign} submitLabel="Create campaign" />
          </CardContent>
        </Card>
        <CampaignPreview
          subject="Saw {{company}} is scaling outbound"
          body="Hi {{firstName}}, noticed {{company}} is building momentum. We help teams send more tailored outbound without the usual manual workload. Open to a quick look at how this could fit your motion?"
        />
      </div>
    </div>
  );
}
