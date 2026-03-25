import { LeadStatus } from "@/generated/prisma/client";
import { z } from "zod";

export const leadSchema = z.object({
  firstName: z.string().trim().min(2),
  lastName: z.string().trim().optional().or(z.literal("")),
  email: z.email().trim(),
  company: z.string().trim().min(2),
  title: z.string().trim().optional().or(z.literal("")),
  website: z.url().trim().optional().or(z.literal("")),
  linkedinUrl: z.url().trim().optional().or(z.literal("")),
  industry: z.string().trim().optional().or(z.literal("")),
  notes: z.string().trim().optional().or(z.literal("")),
  source: z.string().trim().optional().or(z.literal("")),
  status: z.nativeEnum(LeadStatus).default(LeadStatus.NEW),
  tags: z.array(z.string().trim()).default([]),
});

export type LeadInput = z.infer<typeof leadSchema>;
