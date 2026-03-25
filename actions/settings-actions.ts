"use server";

import { revalidatePath } from "next/cache";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { settingsSchema } from "@/lib/validators/auth";

export async function updateSettings(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const parsed = settingsSchema.safeParse({
    companyName: formData.get("companyName"),
    companyWebsite: formData.get("companyWebsite"),
    senderName: formData.get("senderName"),
    senderEmail: formData.get("senderEmail"),
    resendApiKey: formData.get("resendApiKey") || undefined,
    openAiApiKey: formData.get("openAiApiKey") || undefined,
    mockModeOverride: formData.get("mockModeOverride") === "on",
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid settings");
  }

  await db.user.update({
    where: { id: session.user.id },
    data: {
      companyName: parsed.data.companyName,
      companyWebsite: parsed.data.companyWebsite || null,
      senderName: parsed.data.senderName,
      senderEmail: parsed.data.senderEmail,
      resendApiKey: parsed.data.resendApiKey || null,
      openAiApiKey: parsed.data.openAiApiKey || null,
      mockModeOverride: parsed.data.mockModeOverride,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/settings");
}
