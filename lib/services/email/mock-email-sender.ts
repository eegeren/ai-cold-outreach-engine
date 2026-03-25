import { SendProvider } from "@/generated/prisma/client";
import type { EmailSender, SendEmailInput, SendEmailResult } from "@/lib/services/email/email-sender";

export class MockEmailSender implements EmailSender {
  async send(input: SendEmailInput): Promise<SendEmailResult> {
    void input;
    return {
      provider: SendProvider.MOCK,
      isMock: true,
      messageId: `mock-${Date.now()}`,
    };
  }
}
