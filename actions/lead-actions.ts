"use server";

import { revalidatePath } from "next/cache";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { leadSchema } from "@/lib/validators/lead";

function normalizeTags(raw: string) {
  return raw
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export async function createLead(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const parsed = leadSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    company: formData.get("company"),
    title: formData.get("title"),
    website: formData.get("website"),
    linkedinUrl: formData.get("linkedinUrl"),
    industry: formData.get("industry"),
    notes: formData.get("notes"),
    source: formData.get("source"),
    status: formData.get("status"),
    tags: normalizeTags(String(formData.get("tags") || "")),
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid lead");
  }

  await db.lead.create({
    data: {
      ...parsed.data,
      userId: session.user.id,
      lastName: parsed.data.lastName || null,
      title: parsed.data.title || null,
      website: parsed.data.website || null,
      linkedinUrl: parsed.data.linkedinUrl || null,
      industry: parsed.data.industry || null,
      notes: parsed.data.notes || null,
      source: parsed.data.source || null,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/leads");
}

export async function updateLead(leadId: string, formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const parsed = leadSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    company: formData.get("company"),
    title: formData.get("title"),
    website: formData.get("website"),
    linkedinUrl: formData.get("linkedinUrl"),
    industry: formData.get("industry"),
    notes: formData.get("notes"),
    source: formData.get("source"),
    status: formData.get("status"),
    tags: normalizeTags(String(formData.get("tags") || "")),
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid lead");
  }

  await db.lead.update({
    where: { id: leadId },
    data: {
      ...parsed.data,
      userId: session.user.id,
      lastName: parsed.data.lastName || null,
      title: parsed.data.title || null,
      website: parsed.data.website || null,
      linkedinUrl: parsed.data.linkedinUrl || null,
      industry: parsed.data.industry || null,
      notes: parsed.data.notes || null,
      source: parsed.data.source || null,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/leads");
  revalidatePath(`/dashboard/leads/${leadId}`);
}

export async function deleteLead(leadId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  await db.lead.delete({
    where: { id: leadId },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/leads");
}

export async function importLeads(leads: Array<Record<string, string>>) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  for (const rawLead of leads) {
    const parsed = leadSchema.safeParse({
      firstName: rawLead.firstName || rawLead.name?.split(" ")[0] || "Unknown",
      lastName: rawLead.lastName || rawLead.name?.split(" ").slice(1).join(" ") || "",
      email: rawLead.email,
      company: rawLead.company,
      title: rawLead.title || "",
      website: rawLead.website || "",
      linkedinUrl: rawLead.linkedinUrl || "",
      industry: rawLead.industry || "",
      notes: rawLead.notes || "",
      source: rawLead.source || "CSV import",
      status: rawLead.status || "NEW",
      tags: normalizeTags(rawLead.tags || ""),
    });

    if (!parsed.success) {
      continue;
    }

    await db.lead.upsert({
      where: {
        userId_email: {
          userId: session.user.id,
          email: parsed.data.email,
        },
      },
      update: {
        ...parsed.data,
        lastName: parsed.data.lastName || null,
        title: parsed.data.title || null,
        website: parsed.data.website || null,
        linkedinUrl: parsed.data.linkedinUrl || null,
        industry: parsed.data.industry || null,
        notes: parsed.data.notes || null,
        source: parsed.data.source || null,
      },
      create: {
        ...parsed.data,
        userId: session.user.id,
        lastName: parsed.data.lastName || null,
        title: parsed.data.title || null,
        website: parsed.data.website || null,
        linkedinUrl: parsed.data.linkedinUrl || null,
        industry: parsed.data.industry || null,
        notes: parsed.data.notes || null,
        source: parsed.data.source || null,
      },
    });
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/leads");
}
