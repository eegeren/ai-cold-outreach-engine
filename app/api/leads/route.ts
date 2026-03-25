import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const leads = await db.lead.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(leads);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as unknown;

  if (Array.isArray(body)) {
    for (const item of body) {
      if (!item || typeof item !== "object") {
        continue;
      }

      const candidate = item as Record<string, string>;
      if (!candidate.email || !candidate.company) {
        continue;
      }

      await db.lead.upsert({
        where: {
          userId_email: {
            userId: session.user.id,
            email: candidate.email,
          },
        },
        update: {
          firstName: candidate.firstName || "Unknown",
          lastName: candidate.lastName || null,
          company: candidate.company,
          title: candidate.title || null,
          website: candidate.website || null,
          linkedinUrl: candidate.linkedinUrl || null,
          industry: candidate.industry || null,
          notes: candidate.notes || null,
          source: candidate.source || "CSV import",
          tags: (candidate.tags || "").split(",").map((item) => item.trim()).filter(Boolean),
        },
        create: {
          userId: session.user.id,
          firstName: candidate.firstName || "Unknown",
          lastName: candidate.lastName || null,
          email: candidate.email,
          company: candidate.company,
          title: candidate.title || null,
          website: candidate.website || null,
          linkedinUrl: candidate.linkedinUrl || null,
          industry: candidate.industry || null,
          notes: candidate.notes || null,
          source: candidate.source || "CSV import",
          tags: (candidate.tags || "").split(",").map((item) => item.trim()).filter(Boolean),
        },
      });
    }

    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Expected an array payload" }, { status: 400 });
}
