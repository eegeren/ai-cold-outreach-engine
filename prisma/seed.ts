import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import {
  PrismaClient,
  CampaignLeadStatus,
  CampaignStatus,
  LeadStatus,
  SendProvider,
} from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to run the seed script.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

function hoursAgo(value: number) {
  return new Date(Date.now() - value * 60 * 60 * 1000);
}

function daysAgo(value: number) {
  return new Date(Date.now() - value * 24 * 60 * 60 * 1000);
}

function daysFromNow(value: number) {
  return new Date(Date.now() + value * 24 * 60 * 60 * 1000);
}

async function main() {
  const passwordHash = await bcrypt.hash("demo12345", 10);

  const user = await prisma.user.upsert({
    where: { email: "founder@signalstack.ai" },
    update: {},
    create: {
      name: "Ege Demir",
      email: "founder@signalstack.ai",
      passwordHash,
      companyName: "SignalStack AI",
      companyWebsite: "https://signalstack.ai",
      senderName: "Ege",
      senderEmail: "ege@signalstack.ai",
    },
  });

  await prisma.campaignLead.deleteMany();
  await prisma.emailEvent.deleteMany({ where: { userId: user.id } });
  await prisma.generatedEmail.deleteMany({ where: { userId: user.id } });
  await prisma.campaign.deleteMany({ where: { userId: user.id } });
  await prisma.lead.deleteMany({ where: { userId: user.id } });

  const leads = await prisma.lead.createManyAndReturn({
    data: [
      {
        userId: user.id,
        firstName: "Maya",
        lastName: "Chen",
        email: "maya@northstarops.com",
        company: "Northstar Ops",
        title: "VP Growth",
        website: "https://northstarops.com",
        industry: "B2B SaaS",
        notes: "Scaling SDR team and experimenting with outbound.",
        status: LeadStatus.CONTACTED,
        tags: ["high-intent", "saas"],
        source: "Apollo export",
        lastContactedAt: daysAgo(2),
      },
      {
        userId: user.id,
        firstName: "Daniel",
        lastName: "Park",
        email: "daniel@lumahq.io",
        company: "LumaHQ",
        title: "Founder",
        website: "https://lumahq.io",
        industry: "Developer Tools",
        notes: "Looking to automate personalized first-touch.",
        status: LeadStatus.REPLIED,
        tags: ["founder-led-sales"],
        source: "LinkedIn",
        lastContactedAt: daysAgo(4),
      },
      {
        userId: user.id,
        firstName: "Sofia",
        lastName: "Ruiz",
        email: "sofia@brightforge.co",
        company: "Brightforge",
        title: "Head of Revenue",
        website: "https://brightforge.co",
        industry: "Consulting",
        notes: "Interested in outreach quality over volume.",
        status: LeadStatus.NEW,
        tags: ["consulting"],
        source: "Website form",
      },
      {
        userId: user.id,
        firstName: "Aiden",
        lastName: "Cole",
        email: "aiden@parcelpilot.com",
        company: "ParcelPilot",
        title: "Growth Lead",
        website: "https://parcelpilot.com",
        industry: "Logistics",
        notes: "Wants shipping ops case studies.",
        status: LeadStatus.QUALIFIED,
        tags: ["logistics", "qualified"],
        source: "CSV import",
        lastContactedAt: daysAgo(1),
      },
      {
        userId: user.id,
        firstName: "Priya",
        lastName: "Nair",
        email: "priya@craftmetrics.io",
        company: "CraftMetrics",
        title: "Head of Demand Gen",
        website: "https://craftmetrics.io",
        industry: "Marketing Analytics",
        notes: "Running lean team and needs more meetings without extra headcount.",
        status: LeadStatus.CONTACTED,
        tags: ["analytics", "pipeline"],
        source: "Clay enrichment",
        lastContactedAt: daysAgo(3),
      },
      {
        userId: user.id,
        firstName: "Jonas",
        lastName: "Berg",
        email: "jonas@fleetpulse.com",
        company: "FleetPulse",
        title: "COO",
        website: "https://fleetpulse.com",
        industry: "Fleet Management",
        notes: "More interested in process automation than raw lead volume.",
        status: LeadStatus.NEW,
        tags: ["ops", "fleet"],
        source: "Founder network",
      },
      {
        userId: user.id,
        firstName: "Elena",
        lastName: "Petrova",
        email: "elena@atlasgrid.ai",
        company: "AtlasGrid",
        title: "VP Revenue",
        website: "https://atlasgrid.ai",
        industry: "AI Infrastructure",
        notes: "Open to testing personalized outbound for enterprise leads.",
        status: LeadStatus.QUALIFIED,
        tags: ["enterprise", "ai"],
        source: "Partner intro",
        lastContactedAt: daysAgo(1),
      },
      {
        userId: user.id,
        firstName: "Marcus",
        lastName: "Lee",
        email: "marcus@horizonpay.io",
        company: "HorizonPay",
        title: "Founder",
        website: "https://horizonpay.io",
        industry: "Fintech",
        notes: "Wants founder-style outbound that sounds like product conviction, not SDR copy.",
        status: LeadStatus.UNQUALIFIED,
        tags: ["fintech"],
        source: "Outbound research",
        lastContactedAt: daysAgo(10),
      },
    ],
  });

  const [runningCampaign, scheduledCampaign, completedCampaign] = await Promise.all([
    prisma.campaign.create({
      data: {
        userId: user.id,
        name: "Q2 Revenue Team Outreach",
        description: "Intro campaign for revenue leaders at seed to Series B SaaS companies.",
        status: CampaignStatus.RUNNING,
        targetAudience: "Heads of growth, revenue, and sales at B2B startups",
        offer: "AI-powered outbound workflow audit",
        callToAction: "Invite them to a 20-minute teardown call",
        productName: "SignalStack",
        valueProposition: "Generate personalized cold emails and run outbound without a full SDR stack",
        tone: "sharp, warm, founder-led",
        emailSubject: "Saw {{company}} is scaling outbound",
        emailBody:
          "Hi {{firstName}}, noticed {{company}} is growing its revenue motion. We help teams send AI-personalized outbound emails that still feel founder-written. Worth sharing a few ideas tailored to your current motion?",
        sentAt: hoursAgo(18),
      },
    }),
    prisma.campaign.create({
      data: {
        userId: user.id,
        name: "Logistics Ops Personalization Sprint",
        description: "Focused outbound sequence for logistics and fleet operators that need better process visibility.",
        status: CampaignStatus.SCHEDULED,
        targetAudience: "Operations and growth leaders in logistics software",
        offer: "Outbound teardown with logistics-specific messaging angles",
        callToAction: "Ask permission to send 3 tailored ideas",
        productName: "SignalStack",
        valueProposition: "Help ops-heavy SaaS teams scale outreach quality before hiring another SDR",
        tone: "direct, specific, credible",
        emailSubject: "{{firstName}}, one idea for {{company}}'s outbound motion",
        emailBody:
          "Hi {{firstName}}, I noticed {{company}} is operating in a category where generic outbound gets ignored fast. We built SignalStack to produce specific, operator-grade first touches without adding manual research time. Open to me sending 3 tailored angles?",
        scheduledFor: daysFromNow(2),
      },
    }),
    prisma.campaign.create({
      data: {
        userId: user.id,
        name: "Founder-Led Pipeline Reactivation",
        description: "Reactivation motion for previously warm accounts that respond better to founder voice.",
        status: CampaignStatus.COMPLETED,
        targetAudience: "Founders and revenue leaders with dormant outbound lists",
        offer: "Founder-led email rewrite pack",
        callToAction: "Book a short review call",
        productName: "SignalStack",
        valueProposition: "Bring specific founder context into cold outreach without rewriting every email manually",
        tone: "founder-led, concise",
        emailSubject: "{{firstName}}, reopening outbound without sounding automated",
        emailBody:
          "Hi {{firstName}}, most reactivation emails feel recycled. We help teams reopen conversations with context that sounds like it came from a founder, not a sequence tool. Worth a quick look at a sample built for {{company}}?",
        sentAt: daysAgo(9),
      },
    }),
  ]);

  await prisma.campaignLead.createMany({
    data: [
      {
        campaignId: runningCampaign.id,
        leadId: leads[0]!.id,
        status: CampaignLeadStatus.SENT,
        personalizationAngle: "Hiring momentum and scaling SDR throughput",
        lastGeneratedAt: daysAgo(2),
        lastSentAt: daysAgo(2),
      },
      {
        campaignId: runningCampaign.id,
        leadId: leads[1]!.id,
        status: CampaignLeadStatus.REPLIED,
        personalizationAngle: "Founder-led outbound with authentic voice",
        lastGeneratedAt: daysAgo(4),
        lastSentAt: daysAgo(4),
      },
      {
        campaignId: runningCampaign.id,
        leadId: leads[2]!.id,
        status: CampaignLeadStatus.SENT,
        personalizationAngle: "High-trust consulting positioning",
        lastGeneratedAt: hoursAgo(20),
        lastSentAt: hoursAgo(18),
      },
      {
        campaignId: runningCampaign.id,
        leadId: leads[4]!.id,
        status: CampaignLeadStatus.GENERATED,
        personalizationAngle: "Demand gen team needs more pipeline without headcount",
        lastGeneratedAt: hoursAgo(6),
      },
      {
        campaignId: scheduledCampaign.id,
        leadId: leads[3]!.id,
        status: CampaignLeadStatus.PENDING,
        personalizationAngle: "Ops and logistics proof-based messaging",
      },
      {
        campaignId: scheduledCampaign.id,
        leadId: leads[5]!.id,
        status: CampaignLeadStatus.PENDING,
        personalizationAngle: "Operational efficiency and process visibility",
      },
      {
        campaignId: completedCampaign.id,
        leadId: leads[6]!.id,
        status: CampaignLeadStatus.REPLIED,
        personalizationAngle: "Enterprise founder voice with AI credibility",
        lastGeneratedAt: daysAgo(10),
        lastSentAt: daysAgo(9),
      },
      {
        campaignId: completedCampaign.id,
        leadId: leads[7]!.id,
        status: CampaignLeadStatus.SKIPPED,
        personalizationAngle: "Fintech founder angle was too low intent",
      },
    ],
  });

  await prisma.generatedEmail.createMany({
    data: leads.slice(0, 3).map((lead, index) => ({
      userId: user.id,
      leadId: lead.id,
      campaignId: runningCampaign.id,
      subject: [
        "Maya, quick idea for Northstar Ops",
        "Daniel, outbound that still sounds human",
        "Sofia, a better first-touch for Brightforge",
      ][index]!,
      body: [
        "Hi Maya, noticed Northstar Ops is hiring on the growth side. We help SaaS teams ship personalized outbound without adding SDR overhead. If useful, I can send over 3 angles tailored to your ICP.",
        "Hi Daniel, founder-led outbound works when the first message sounds specific, not automated. We built SignalStack to generate that layer fast. Open to seeing a sample sequence for LumaHQ?",
        "Hi Sofia, Brightforge seems positioned around high-trust consulting engagements. I think your outbound could lean harder into proof and speed. Happy to share a draft email if useful.",
      ][index]!,
      model: "mock-gpt-outreach-v1",
      isMock: true,
    })),
  });

  await prisma.generatedEmail.createMany({
    data: [
      {
        userId: user.id,
        leadId: leads[4]!.id,
        campaignId: runningCampaign.id,
        subject: "Priya, a demand gen angle worth testing at CraftMetrics",
        body: "Hi Priya, teams like CraftMetrics usually do not need more generic sequences. They need first touches that sound like they understand the funnel bottlenecks already. I can send over 3 message angles built around your current demand gen motion if useful.",
        model: "mock-gpt-outreach-v1",
        isMock: true,
      },
      {
        userId: user.id,
        leadId: leads[6]!.id,
        campaignId: completedCampaign.id,
        subject: "Elena, outbound that sounds like AtlasGrid's point of view",
        body: "Hi Elena, most AI infrastructure outreach sounds interchangeable right now. We help teams generate founder-style first touches grounded in a specific account thesis. Open to seeing how that would look for AtlasGrid?",
        model: "gpt-5.4-mini",
        isMock: false,
      },
    ],
  });

  await prisma.emailEvent.createMany({
    data: [
      {
        userId: user.id,
        leadId: leads[0]!.id,
        campaignId: runningCampaign.id,
        provider: SendProvider.MOCK,
        messageId: "mock-msg-001",
        subject: "Maya, quick idea for Northstar Ops",
        body: "Mock send body",
        isMock: true,
        deliveredAt: daysAgo(2),
        opened: true,
        openedAt: daysAgo(2),
      },
      {
        userId: user.id,
        leadId: leads[1]!.id,
        campaignId: runningCampaign.id,
        provider: SendProvider.MOCK,
        messageId: "mock-msg-002",
        subject: "Daniel, outbound that still sounds human",
        body: "Mock send body",
        isMock: true,
        deliveredAt: daysAgo(4),
        opened: true,
        clicked: true,
        replied: true,
        openedAt: daysAgo(4),
        clickedAt: daysAgo(4),
        repliedAt: daysAgo(3),
      },
      {
        userId: user.id,
        leadId: leads[2]!.id,
        campaignId: runningCampaign.id,
        provider: SendProvider.MOCK,
        messageId: "mock-msg-003",
        subject: "Sofia, a better first-touch for Brightforge",
        body: "Mock send body",
        isMock: true,
        deliveredAt: hoursAgo(18),
      },
      {
        userId: user.id,
        leadId: leads[6]!.id,
        campaignId: completedCampaign.id,
        provider: SendProvider.RESEND,
        messageId: "resend-msg-101",
        subject: "Elena, outbound that sounds like AtlasGrid's point of view",
        body: "Resend send body",
        isMock: false,
        deliveredAt: daysAgo(9),
        opened: true,
        clicked: true,
        replied: true,
        openedAt: daysAgo(9),
        clickedAt: daysAgo(8),
        repliedAt: daysAgo(8),
      },
      {
        userId: user.id,
        leadId: leads[3]!.id,
        campaignId: completedCampaign.id,
        provider: SendProvider.MOCK,
        messageId: "mock-msg-104",
        subject: "Aiden, founder-led outbound for ParcelPilot",
        body: "Mock send body",
        isMock: true,
        deliveredAt: daysAgo(8),
        opened: true,
        openedAt: daysAgo(8),
      },
      {
        userId: user.id,
        leadId: leads[4]!.id,
        campaignId: completedCampaign.id,
        provider: SendProvider.MOCK,
        messageId: "mock-msg-105",
        subject: "Priya, more pipeline without adding SDR overhead",
        body: "Mock send body",
        isMock: true,
        deliveredAt: daysAgo(8),
        opened: true,
        clicked: true,
        openedAt: daysAgo(8),
        clickedAt: daysAgo(8),
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
