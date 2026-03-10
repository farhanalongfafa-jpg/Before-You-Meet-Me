import { NextRequest, NextResponse } from "next/server";
import { herTurnPrompts, mutualQuestions } from "@/data/content";

type Answers = Record<string, "A" | "B">;

interface SubmissionPayload {
  answers?: Answers;
  primaryCta?: string;
  secondaryCta?: string;
  selectedCta?: string;
  submittedAt?: string;
  source?: string;
}

interface ResponseRecord {
  answers: Answers;
  primaryCta: string;
  secondaryCta: string;
  selectedCta: string;
  source: string;
  submittedAt: string;
  receivedAt: string;
  userAgent: string;
  forwardedFor: string;
}

type QuestionMeta = {
  id: string;
  section: string;
  question: string;
  optionA: string;
  optionB: string;
};

const questionMetaById = new Map<string, QuestionMeta>(
  [
    ...mutualQuestions.map((q) => ({ ...q, section: "Mutual" })),
    ...herTurnPrompts.map((q) => ({ ...q, section: "Your Turn" })),
  ].map((q) => [
    q.id,
    {
      id: q.id,
      section: q.section,
      question: q.question,
      optionA: q.optionA,
      optionB: q.optionB,
    },
  ])
);

const preferredOrder = ["q1", "q2", "q3", "h1", "h2", "h3"] as const;

function parsePayload(raw: string): SubmissionPayload | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as SubmissionPayload;
    return parsed;
  } catch {
    return null;
  }
}

function buildTelegramMessage(record: ResponseRecord) {
  const orderedAnswerIds = [
    ...preferredOrder.filter((id) => record.answers[id]),
    ...Object.keys(record.answers)
      .filter((id) => !preferredOrder.includes(id as (typeof preferredOrder)[number]))
      .sort((a, b) => a.localeCompare(b)),
  ];

  const detailedAnswers = orderedAnswerIds
    .map((id) => {
      const value = record.answers[id];
      const meta = questionMetaById.get(id);

      if (!meta) return `${id}: ${value}`;

      const pickedText = value === "A" ? meta.optionA : meta.optionB;
      return [
        `${id} (${meta.section})`,
        `Q: ${meta.question}`,
        `Picked ${value}: ${pickedText}`,
      ].join("\n");
    })
    .join("\n\n");

  return [
    "New website response",
    "",
    `Primary CTA: ${record.primaryCta || "-"}`,
    `Secondary CTA: ${record.secondaryCta || "-"}`,
    `Clicked CTA: ${record.selectedCta || "-"}`,
    `Source: ${record.source}`,
    `Submitted: ${record.submittedAt}`,
    `Received: ${record.receivedAt}`,
    "",
    "Full Answers:",
    detailedAnswers || "(none)",
  ].join("\n");
}

async function resolveTelegramChatId(token: string) {
  const configuredChatId = process.env.TELEGRAM_CHAT_ID;
  if (configuredChatId) return configuredChatId;

  // Best-effort fallback: use latest chat that messaged the bot.
  try {
    const res = await fetch(
      `https://api.telegram.org/bot${token}/getUpdates?limit=1&timeout=0`,
      { cache: "no-store" }
    );
    if (!res.ok) return null;

    const data = (await res.json()) as {
      ok?: boolean;
      result?: Array<{
        message?: { chat?: { id?: number | string } };
        edited_message?: { chat?: { id?: number | string } };
        channel_post?: { chat?: { id?: number | string } };
        edited_channel_post?: { chat?: { id?: number | string } };
        my_chat_member?: { chat?: { id?: number | string } };
      }>;
    };

    const latest = data.result?.[data.result.length - 1];
    const chatId =
      latest?.message?.chat?.id ??
      latest?.edited_message?.chat?.id ??
      latest?.channel_post?.chat?.id ??
      latest?.edited_channel_post?.chat?.id ??
      latest?.my_chat_member?.chat?.id;
    if (chatId === undefined || chatId === null) return null;
    return String(chatId);
  } catch {
    return null;
  }
}

interface TelegramSendResult {
  ok: boolean;
  reason: string;
}

async function sendTelegramNotification(record: ResponseRecord): Promise<TelegramSendResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return { ok: false, reason: "missing TELEGRAM_BOT_TOKEN" };

  const chatId = await resolveTelegramChatId(token);
  if (!chatId) return { ok: false, reason: "missing TELEGRAM_CHAT_ID and no chat found via getUpdates" };

  const text = buildTelegramMessage(record);
  try {
    const sendRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
      }),
      cache: "no-store",
    });

    if (!sendRes.ok) {
      let description = "";
      try {
        const errorData = (await sendRes.json()) as { description?: string };
        description = errorData.description ? ` (${errorData.description})` : "";
      } catch {
        // ignore parse errors
      }
      return { ok: false, reason: `telegram sendMessage failed: ${sendRes.status}${description}` };
    }

    return { ok: true, reason: "delivered" };
  } catch {
    return { ok: false, reason: "network error while calling telegram api" };
  }
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const payload = parsePayload(rawBody);

  if (!payload) {
    return new NextResponse(null, { status: 204 });
  }

  const responseRecord: ResponseRecord = {
    answers: payload.answers ?? {},
    primaryCta: payload.primaryCta ?? "",
    secondaryCta: payload.secondaryCta ?? "",
    selectedCta: payload.selectedCta ?? payload.primaryCta ?? "",
    source: payload.source ?? "unknown",
    submittedAt: payload.submittedAt ?? new Date().toISOString(),
    receivedAt: new Date().toISOString(),
    userAgent: request.headers.get("user-agent") ?? "",
    forwardedFor: request.headers.get("x-forwarded-for") ?? "",
  };

  const telegram = await sendTelegramNotification(responseRecord);

  // Optional webhook forwarding for real-time notifications.
  // Set RESPONSES_WEBHOOK_URL in your environment to enable.
  const webhookUrl = process.env.RESPONSES_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.RESPONSES_WEBHOOK_SECRET
            ? { Authorization: `Bearer ${process.env.RESPONSES_WEBHOOK_SECRET}` }
            : {}),
        },
        body: JSON.stringify(responseRecord),
        cache: "no-store",
      });
    } catch {
      // Keep response silent for the visitor even if webhook fails.
    }
  }

  if (!telegram.ok && !webhookUrl && process.env.NODE_ENV !== "production") {
    // Dev-only fallback visibility; keep production logs quiet.
    console.warn(`[response-capture] telegram not delivered: ${telegram.reason}`);
    console.info("[response-capture]", JSON.stringify(responseRecord));
  }

  return new NextResponse(null, { status: 204 });
}
