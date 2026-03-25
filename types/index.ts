import type { Campaign, EmailEvent, GeneratedEmail, Lead, User } from "@/generated/prisma/client";

export type AppUser = Omit<User, "passwordHash" | "resendApiKey" | "openAiApiKey">;

export type LeadWithStats = Lead & {
  emailEvents: EmailEvent[];
  generatedEmails: GeneratedEmail[];
};

export type CampaignWithCounts = Campaign & {
  _count?: {
    emailEvents: number;
    generatedEmails: number;
  };
  emailEvents?: EmailEvent[];
};
