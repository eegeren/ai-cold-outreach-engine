import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { sendEmail } from "@/lib/services/email/email-sender";
import { z } from "zod";

const bodySchema = z.object({
  leadId: z.string().cuid(),
  campaignId: z.string().cuid().optional(),
  subject: z.string().min(1),
  body: z.string().min(1),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as unknown;
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid payload" }, { status: 400 });
  }

  const result = await sendEmail({
    userId: session.user.id,
    leadId: parsed.data.leadId,
    campaignId: parsed.data.campaignId,
    subject: parsed.data.subject,
    body: parsed.data.body,
  });

  return NextResponse.json(result);
}
