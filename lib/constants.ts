import type { CampaignStatus, LeadStatus } from "@/generated/prisma/client";

export const appName = "SignalStack";
export const appDescription =
  "AI-powered cold outreach for lean revenue teams. Manage leads, generate personalized emails, and track campaign performance.";

export const dashboardNav = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/leads", label: "Leads" },
  { href: "/dashboard/campaigns", label: "Campaigns" },
  { href: "/dashboard/analytics", label: "Analytics" },
  { href: "/dashboard/settings", label: "Settings" },
];

export const leadStatusOptions: Array<{ value: LeadStatus; label: string }> = [
  { value: "NEW", label: "New" },
  { value: "CONTACTED", label: "Contacted" },
  { value: "REPLIED", label: "Replied" },
  { value: "QUALIFIED", label: "Qualified" },
  { value: "UNQUALIFIED", label: "Unqualified" },
];

export const campaignStatusOptions: Array<{ value: CampaignStatus; label: string }> = [
  { value: "DRAFT", label: "Draft" },
  { value: "SCHEDULED", label: "Scheduled" },
  { value: "RUNNING", label: "Running" },
  { value: "COMPLETED", label: "Completed" },
];

export const defaultCampaignTones = [
  "consultative",
  "founder-led",
  "direct",
  "warm",
  "assertive",
];
