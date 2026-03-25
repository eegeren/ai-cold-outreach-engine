import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(_request: Request, context: RouteContext<"/api/campaigns/[id]">) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const campaign = await db.campaign.findFirst({
    where: { id, userId: session.user.id },
    include: {
      emailEvents: {
        include: { lead: true },
        orderBy: { createdAt: "desc" },
      },
      generatedEmails: {
        include: { lead: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!campaign) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(campaign);
}
