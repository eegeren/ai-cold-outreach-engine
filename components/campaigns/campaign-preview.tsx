import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type CampaignPreviewProps = {
  subject: string;
  body: string;
};

export function CampaignPreview({ subject, body }: CampaignPreviewProps) {
  return (
    <Card className="bg-slate-950 text-white">
      <CardHeader>
        <CardTitle className="text-white">Preview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm leading-7 text-slate-300">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Subject</p>
          <p className="text-base font-medium text-white">{subject}</p>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Body</p>
          <p className="whitespace-pre-wrap">{body}</p>
        </div>
      </CardContent>
    </Card>
  );
}
