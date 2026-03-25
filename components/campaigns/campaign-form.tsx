import { campaignStatusOptions, defaultCampaignTones } from "@/lib/constants";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type CampaignFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  defaults?: {
    name?: string | null;
    description?: string | null;
    targetAudience?: string | null;
    offer?: string | null;
    callToAction?: string | null;
    productName?: string | null;
    valueProposition?: string | null;
    tone?: string | null;
    emailSubject?: string | null;
    emailBody?: string | null;
    status?: string | null;
  };
  submitLabel?: string;
};

export function CampaignForm({ action, defaults, submitLabel = "Save campaign" }: CampaignFormProps) {
  return (
    <form action={action} className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Campaign name</Label>
          <Input id="name" name="name" defaultValue={defaults?.name || ""} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="productName">Product name</Label>
          <Input id="productName" name="productName" defaultValue={defaults?.productName || ""} required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" defaultValue={defaults?.description || ""} />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="targetAudience">Target audience</Label>
          <Input id="targetAudience" name="targetAudience" defaultValue={defaults?.targetAudience || ""} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="offer">Offer</Label>
          <Input id="offer" name="offer" defaultValue={defaults?.offer || ""} />
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="callToAction">CTA</Label>
          <Input id="callToAction" name="callToAction" defaultValue={defaults?.callToAction || ""} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="tone">Tone</Label>
          <Input id="tone" name="tone" defaultValue={defaults?.tone || defaultCampaignTones[0]} list="tones" />
          <datalist id="tones">
            {defaultCampaignTones.map((tone) => <option key={tone} value={tone} />)}
          </datalist>
        </div>
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <select
            id="status"
            name="status"
            defaultValue={defaults?.status || "DRAFT"}
            className="flex h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-950 outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
          >
            {campaignStatusOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="valueProposition">Value proposition</Label>
        <Textarea id="valueProposition" name="valueProposition" defaultValue={defaults?.valueProposition || ""} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="emailSubject">Email subject template</Label>
        <Input id="emailSubject" name="emailSubject" defaultValue={defaults?.emailSubject || ""} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="emailBody">Email body template</Label>
        <Textarea id="emailBody" name="emailBody" defaultValue={defaults?.emailBody || ""} required />
      </div>
      <Button className="w-full sm:w-fit">{submitLabel}</Button>
    </form>
  );
}
