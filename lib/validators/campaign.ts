import { CampaignStatus } from "@/generated/prisma/client";
import { z } from "zod";

export const campaignSchema = z.object({
  name: z.string().trim().min(3),
  description: z.string().trim().optional().or(z.literal("")),
  targetAudience: z.string().trim().optional().or(z.literal("")),
  offer: z.string().trim().optional().or(z.literal("")),
  callToAction: z.string().trim().optional().or(z.literal("")),
  productName: z.string().trim().min(2),
  valueProposition: z.string().trim().min(10),
  tone: z.string().trim().min(2),
  emailSubject: z.string().trim().min(5),
  emailBody: z.string().trim().min(20),
  status: z.nativeEnum(CampaignStatus).default(CampaignStatus.DRAFT),
  scheduledFor: z.string().optional().or(z.literal("")),
});

export const generateEmailSchema = z.object({
  campaignId: z.string().cuid().optional(),
  leadId: z.string().cuid(),
  promptContext: z.string().trim().optional().or(z.literal("")),
});

export type CampaignInput = z.infer<typeof campaignSchema>;
