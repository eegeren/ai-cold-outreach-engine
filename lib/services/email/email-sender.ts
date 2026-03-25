import { SendProvider } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import { MockEmailSender } from "@/lib/services/email/mock-email-sender";
import { ResendEmailSender } from "@/lib/services/email/resend-email-sender";

export type SendEmailInput = {
  userId: string;
  leadId: string;
  campaignId?: string | null;
  subject: string;
  body: string;
};

export type SendEmailResult = {
  provider: SendProvider;
  isMock: boolean;
  messageId: string;
};

export interface EmailSender {
  send(input: SendEmailInput): Promise<SendEmailResult>;
}

export async function sendEmail(input: SendEmailInput) {
  const user = await db.user.findUniqueOrThrow({ where: { id: input.userId } });
  const lead = await db.lead.findUniqueOrThrow({ where: { id: input.leadId } });
  const sender = user.mockModeOverride || (!user.resendApiKey && !process.env.RESEND_API_KEY)
    ? new MockEmailSender()
    : new ResendEmailSender(user.resendApiKey || process.env.RESEND_API_KEY!);

  const result = await sender.send(input);

  await db.emailEvent.create({
    data: {
      userId: input.userId,
      leadId: input.leadId,
      campaignId: input.campaignId || null,
      provider: result.provider,
      subject: input.subject,
      body: input.body,
      messageId: result.messageId,
      isMock: result.isMock,
      deliveredAt: new Date(),
    },
  });

  await db.lead.update({
    where: { id: lead.id },
    data: {
      lastContactedAt: new Date(),
    },
  });

  return result;
}
