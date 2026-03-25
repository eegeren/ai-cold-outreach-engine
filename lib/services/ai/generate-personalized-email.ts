import { db } from "@/lib/db";
import { buildPersonalizedEmailPrompt } from "@/lib/services/ai/prompt-builder";

type GenerateInput = {
  userId: string;
  leadId: string;
  campaignId?: string | null;
  promptContext?: string;
};

function buildMockEmail(input: {
  senderName: string;
  companyName: string;
  leadFirstName: string;
  leadCompany: string;
  leadTitle?: string | null;
  offer?: string | null;
}) {
  return {
    subject: `${input.leadFirstName}, idea for ${input.leadCompany}`,
    body: `Hi ${input.leadFirstName}, noticed ${input.leadCompany} is building momentum${input.leadTitle ? ` on the ${input.leadTitle} side` : ""}. I run ${input.companyName}, where we help teams ship tailored outbound without the usual manual lift. If useful, I can send over ${input.offer || "a few outreach angles"} that fit your current motion. - ${input.senderName}`,
    model: "mock-gpt-outreach-v1",
    isMock: true,
  };
}

async function callOpenAI(prompt: string, apiKey: string) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-5-mini",
      input: [
        {
          role: "system",
          content: [{ type: "input_text", text: "Return valid JSON only." }],
        },
        {
          role: "user",
          content: [{ type: "input_text", text: prompt }],
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "personalized_email",
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              subject: { type: "string" },
              body: { type: "string" },
            },
            required: ["subject", "body"],
          },
        },
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed with status ${response.status}`);
  }

  const data = (await response.json()) as {
    output_text?: string;
  };

  if (!data.output_text) {
    throw new Error("OpenAI response did not include output_text");
  }

  const parsed = JSON.parse(data.output_text) as { subject: string; body: string };
  return { ...parsed, model: "gpt-5-mini", isMock: false };
}

export async function generatePersonalizedEmail({
  userId,
  leadId,
  campaignId,
  promptContext,
}: GenerateInput) {
  const user = await db.user.findUniqueOrThrow({
    where: { id: userId },
  });

  const lead = await db.lead.findFirstOrThrow({
    where: { id: leadId, userId },
  });

  const campaign = campaignId
    ? await db.campaign.findFirst({
        where: { id: campaignId, userId },
      })
    : null;

  const useMock =
    user.mockModeOverride === true ||
    (!user.openAiApiKey && !process.env.OPENAI_API_KEY);

  const email = useMock
    ? buildMockEmail({
        senderName: user.senderName || user.name,
        companyName: user.companyName || "Your company",
        leadFirstName: lead.firstName,
        leadCompany: lead.company,
        leadTitle: lead.title,
        offer: campaign?.offer,
      })
    : await callOpenAI(
        buildPersonalizedEmailPrompt({
          user,
          lead,
          campaign,
          promptContext,
        }),
        user.openAiApiKey || process.env.OPENAI_API_KEY!,
      );

  const generated = await db.generatedEmail.create({
    data: {
      userId,
      leadId,
      campaignId: campaignId || null,
      subject: email.subject,
      body: email.body,
      model: email.model,
      isMock: email.isMock,
    },
  });

  return generated;
}
