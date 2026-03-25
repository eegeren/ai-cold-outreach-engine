import { runCampaign } from "@/actions/campaign-actions";
import { Button } from "@/components/ui/button";

export function SendCampaignButton({ campaignId }: { campaignId: string }) {
  return (
    <form
      action={async () => {
        "use server";
        await runCampaign(campaignId);
      }}
    >
      <Button>Send Campaign</Button>
    </form>
  );
}
