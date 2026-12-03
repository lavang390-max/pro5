import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { EmailTemplate } from "@/components/email-template";
import { config } from "@/data/config";

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name is too short")
    .max(100, "Full name is too long"),
  email: z
    .string()
    .trim()
    .max(254, "Email address is too long")
    .email("Invalid email address"),
  message: z
    .string()
    .trim()
    .min(5, "Message is too short")
    .max(5000, "Message is too long"),
  // Honeypot: hidden from people in the form, so only bots fill it in.
  website: z.string().optional(),
});

// Best-effort, per-instance rate limit: a few messages per IP per window.
// On serverless hosts each instance keeps its own counter, so this slows
// down spam rather than guaranteeing a hard limit.
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const recentRequests = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (recentRequests.size > 500) {
    recentRequests.forEach((times, key) => {
      if (times.every((t) => t <= windowStart)) recentRequests.delete(key);
    });
  }

  const times = (recentRequests.get(ip) ?? []).filter((t) => t > windowStart);
  if (times.length >= RATE_LIMIT_MAX) {
    recentRequests.set(ip, times);
    return true;
  }
  times.push(now);
  recentRequests.set(ip, times);
  return false;
}

function getClientIp(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const { fullName, email, message, website } = parsed.data;

    // Bot filled in the honeypot: pretend it worked, send nothing.
    if (website) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    if (isRateLimited(getClientIp(req))) {
      return NextResponse.json(
        { error: "Too many messages. Please try again in a few minutes." },
        { status: 429 }
      );
    }
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          ok: true,
          simulated: true,
          message: "Email service is in demo mode (RESEND_API_KEY is not configured).",
        },
        { status: 200 }
      );
    }

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: [config.email],
      subject: `Contact from ${fullName}`,
      replyTo: email,
      react: EmailTemplate({ fullName, email, message }),
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, data }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to process contact request" },
      { status: 500 }
    );
  }
}
