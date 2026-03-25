import type { Campaign, Lead, User } from "@/generated/prisma/client";

type PromptInput = {
  user: Pick<User, "name" | "companyName" | "companyWebsite" | "senderName">;
  lead: Pick<Lead, "firstName" | "lastName" | "company" | "title" | "website" | "industry" | "notes">;
  campaign?: Pick<
    Campaign,
    | "name"
    | "targetAudience"
    | "offer"
    | "callToAction"
    | "productName"
    | "valueProposition"
    | "tone"
    | "emailSubject"
    | "emailBody"
  > | null;
  promptContext?: string;
};

export function buildPersonalizedEmailPrompt({
  user,
  lead,
  campaign,
  promptContext,
}: PromptInput) {
  return `
You are an expert outbound SDR writing one short, high-quality cold email.

Sender:
- Name: ${user.senderName || user.name}
- Company: ${user.companyName || "Unknown company"}
- Website: ${user.companyWebsite || "N/A"}

Recipient:
- First name: ${lead.firstName}
- Last name: ${lead.lastName || "N/A"}
- Company: ${lead.company}
- Title: ${lead.title || "N/A"}
- Website: ${lead.website || "N/A"}
- Industry: ${lead.industry || "N/A"}
- Notes: ${lead.notes || "N/A"}

Campaign:
- Name: ${campaign?.name || "Ad hoc generation"}
- Audience: ${campaign?.targetAudience || "N/A"}
- Offer: ${campaign?.offer || "N/A"}
- CTA: ${campaign?.callToAction || "Book a call"}
- Product: ${campaign?.productName || user.companyName || "Our product"}
- Value proposition: ${campaign?.valueProposition || "N/A"}
- Tone: ${campaign?.tone || "consultative"}
- Subject inspiration: ${campaign?.emailSubject || "Specific and concise"}
- Body inspiration: ${campaign?.emailBody || "Personalized, low-friction, outcome-oriented"}

Extra context:
${promptContext || "None"}

Requirements:
- Keep the subject under 8 words
- Keep the body under 120 words
- Make it sound human, direct, and specific
- Avoid fake personalization
- End with a low-friction CTA

Return JSON with keys: subject, body
`.trim();
}
