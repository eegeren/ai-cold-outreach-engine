import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { LeadWithStats } from "@/types";

export function LeadDetail({ lead }: { lead: LeadWithStats }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <Card>
        <CardHeader>
          <CardTitle>{lead.firstName} {lead.lastName}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-600">
          <p><span className="font-medium text-slate-950">Email:</span> {lead.email}</p>
          <p><span className="font-medium text-slate-950">Company:</span> {lead.company}</p>
          <p><span className="font-medium text-slate-950">Role:</span> {lead.title || "Unknown"}</p>
          <p><span className="font-medium text-slate-950">Industry:</span> {lead.industry || "Unknown"}</p>
          <div className="flex gap-2 pt-2">
            <Badge>{lead.status}</Badge>
            {lead.tags.map((tag) => <Badge key={tag} className="bg-amber-50 text-amber-700">{tag}</Badge>)}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Activity snapshot</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-2xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">Generated drafts</p>
            <p className="mt-2 text-3xl font-semibold text-slate-950">{lead.generatedEmails.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">Email events</p>
            <p className="mt-2 text-3xl font-semibold text-slate-950">{lead.emailEvents.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-4 text-sm text-slate-600">
            <p className="font-medium text-slate-950">Notes</p>
            <p className="mt-2 leading-6">{lead.notes || "No notes recorded yet."}</p>
            <p className="mt-3 text-xs text-slate-500">Last updated {formatDate(lead.updatedAt)}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
