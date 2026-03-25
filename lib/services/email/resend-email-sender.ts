import { SendProvider } from "@/generated/prisma/client";
import type { EmailSender, SendEmailInput, SendEmailResult } from "@/lib/services/email/email-sender";

export class ResendEmailSender implements EmailSender {
  constructor(private readonly apiKey: string) {}

  async send(input: SendEmailInput): Promise<SendEmailResult> {
    const senderEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: senderEmail,
        to: [await this.lookupLeadEmail(input.leadId)],
        subject: input.subject,
        text: input.body,
      }),
    });

    if (!response.ok) {
      throw new Error(`Resend request failed with status ${response.status}`);
    }

    const data = (await response.json()) as { id?: string };
    return {
      provider: SendProvider.RESEND,
      isMock: false,
      messageId: data.id || `resend-${Date.now()}`,
    };
  }

  private async lookupLeadEmail(leadId: string) {
    const { db } = await import("@/lib/db");
    const lead = await db.lead.findUniqueOrThrow({ where: { id: leadId } });
    return lead.email;
  }
}
