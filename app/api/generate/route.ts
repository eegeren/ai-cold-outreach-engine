import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { generatePersonalizedEmail } from "@/lib/services/ai/generate-personalized-email";
import { generateEmailSchema } from "@/lib/validators/campaign";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as unknown;
  const parsed = generateEmailSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid payload" }, { status: 400 });
  }

  const generated = await generatePersonalizedEmail({
    userId: session.user.id,
    leadId: parsed.data.leadId,
    campaignId: parsed.data.campaignId,
    promptContext: parsed.data.promptContext,
  });

  return NextResponse.json(generated);
}
