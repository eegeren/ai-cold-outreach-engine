import { z } from "zod";

export const loginSchema = z.object({
  email: z.email().trim(),
  password: z.string().min(8),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2),
  email: z.email().trim(),
  password: z.string().min(8),
  companyName: z.string().trim().min(2),
});

export const settingsSchema = z.object({
  companyName: z.string().trim().min(2),
  companyWebsite: z.url().trim().or(z.literal("")),
  senderName: z.string().trim().min(2),
  senderEmail: z.email().trim(),
  resendApiKey: z.string().trim().optional(),
  openAiApiKey: z.string().trim().optional(),
  mockModeOverride: z.boolean().default(false),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
