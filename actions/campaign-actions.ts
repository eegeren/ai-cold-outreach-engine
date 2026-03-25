"use server";

import { revalidatePath } from "next/cache";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { sendCampaign } from "@/lib/services/campaigns/send-campaign";
import { campaignSchema } from "@/lib/validators/campaign";

export async function createCampaign(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const parsed = campaignSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    targetAudience: formData.get("targetAudience"),
    offer: formData.get("offer"),
    callToAction: formData.get("callToAction"),
    productName: formData.get("productName"),
    valueProposition: formData.get("valueProposition"),
    tone: formData.get("tone"),
    emailSubject: formData.get("emailSubject"),
    emailBody: formData.get("emailBody"),
    status: formData.get("status"),
    scheduledFor: formData.get("scheduledFor"),
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid campaign");
  }

  await db.campaign.create({
    data: {
      ...parsed.data,
      userId: session.user.id,
      description: parsed.data.description || null,
      targetAudience: parsed.data.targetAudience || null,
      offer: parsed.data.offer || null,
      callToAction: parsed.data.callToAction || null,
      scheduledFor: parsed.data.scheduledFor ? new Date(parsed.data.scheduledFor) : null,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/campaigns");
}

export async function updateCampaign(campaignId: string, formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const parsed = campaignSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    targetAudience: formData.get("targetAudience"),
    offer: formData.get("offer"),
    callToAction: formData.get("callToAction"),
    productName: formData.get("productName"),
    valueProposition: formData.get("valueProposition"),
    tone: formData.get("tone"),
    emailSubject: formData.get("emailSubject"),
    emailBody: formData.get("emailBody"),
    status: formData.get("status"),
    scheduledFor: formData.get("scheduledFor"),
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid campaign");
  }

  await db.campaign.update({
    where: { id: campaignId },
    data: {
      ...parsed.data,
      description: parsed.data.description || null,
      targetAudience: parsed.data.targetAudience || null,
      offer: parsed.data.offer || null,
      callToAction: parsed.data.callToAction || null,
      scheduledFor: parsed.data.scheduledFor ? new Date(parsed.data.scheduledFor) : null,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/campaigns");
  revalidatePath(`/dashboard/campaigns/${campaignId}`);
}

export async function runCampaign(campaignId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  await sendCampaign(session.user.id, campaignId);
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/campaigns");
  revalidatePath(`/dashboard/campaigns/${campaignId}`);
}
