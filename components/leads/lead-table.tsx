import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Lead } from "@/generated/prisma/client";

export function LeadTable({ leads }: { leads: Lead[] }) {
  if (!leads.length) {
    return (
      <Card className="bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(244,248,246,0.95))]">
        <CardContent className="flex min-h-72 flex-col items-center justify-center gap-3 text-center">
          <p className="text-lg font-semibold text-slate-950">No leads yet</p>
          <p className="max-w-md text-sm leading-6 text-slate-600">
            Add your first lead manually or import a CSV. Once the list exists, this table becomes the working surface
            for campaign execution.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden bg-white/90">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Lead</th>
                <th className="px-5 py-4 font-medium">Company</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Source</th>
                <th className="px-5 py-4 font-medium">Last Contact</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b border-slate-100 transition hover:bg-slate-50/70 last:border-0">
                  <td className="px-5 py-4">
                    <Link href={`/dashboard/leads/${lead.id}`} className="font-medium text-slate-950 hover:text-amber-700">
                      {lead.firstName} {lead.lastName}
                    </Link>
                    <p className="text-slate-500">{lead.email}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-700">
                    <p>{lead.company}</p>
                    <p className="text-slate-500">{lead.title || "No title"}</p>
                  </td>
                  <td className="px-5 py-4">
                    <Badge>{lead.status}</Badge>
                  </td>
                  <td className="px-5 py-4 text-slate-500">{lead.source || "Manual"}</td>
                  <td className="px-5 py-4 text-slate-500">{formatDate(lead.lastContactedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
