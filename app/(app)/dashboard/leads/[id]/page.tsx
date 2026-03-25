import { deleteLead, updateLead } from "@/actions/lead-actions";
import { LeadDetail } from "@/components/leads/lead-detail";
import { LeadForm } from "@/components/leads/lead-form";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function LeadDetailPage(props: PageProps<"/dashboard/leads/[id]">) {
  const user = await requireUser();
  const { id } = await props.params;

  const lead = await db.lead.findFirstOrThrow({
    where: { id, userId: user.id },
    include: {
      emailEvents: true,
      generatedEmails: true,
    },
  });

  return (
    <div className="space-y-6">
      <PageHeader title={`${lead.firstName} ${lead.lastName || ""}`.trim()} description="Inspect the lead record, engagement history, and update contact metadata." />
      <LeadDetail lead={lead} />
      <Card>
        <CardHeader>
          <CardTitle>Edit lead</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <LeadForm action={updateLead.bind(null, lead.id)} submitLabel="Update lead" defaults={lead} />
          <form action={deleteLead.bind(null, lead.id)}>
            <Button variant="destructive">Delete lead</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
