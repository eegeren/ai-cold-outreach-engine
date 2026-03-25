import { createLead } from "@/actions/lead-actions";
import { CsvImport } from "@/components/leads/csv-import";
import { LeadForm } from "@/components/leads/lead-form";
import { LeadTable } from "@/components/leads/lead-table";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function LeadsPage() {
  const user = await requireUser();
  const leads = await db.lead.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Leads" description="Manage your contact base, keep context attached, and import lists without leaving the workspace." />
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <LeadTable leads={leads} />
        <Card>
          <CardHeader>
            <CardTitle>Add lead</CardTitle>
          </CardHeader>
          <CardContent>
            <LeadForm action={createLead} submitLabel="Create lead" />
          </CardContent>
        </Card>
      </div>
      <CsvImport />
    </div>
  );
}
