import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { getSiteSettings } from "@/sanity/lib/content";

// Demo requests are emailed, never stored. Sanity's free plan only offers
// public datasets, so a "Demo Requests" list in the Studio would have made
// every lead's name and email publicly queryable.
export const runtime = "nodejs";

const MAX_FIELD_LENGTH = 200;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Enough to stop a script hammering the client's mailbox. In-memory, so it is
// per-instance — fine for a single-instance deploy, and the honeypot catches
// most of the rest.
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const recentSubmissions = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const hits = (recentSubmissions.get(key) ?? []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
  hits.push(now);
  recentSubmissions.set(key, hits);
  return hits.length > RATE_LIMIT_MAX;
}

function readField(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, MAX_FIELD_LENGTH) : "";
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // The honeypot field is invisible to people. Report success so the bot
  // moves on rather than retrying with a different shape.
  if (readField(payload.company)) return NextResponse.json({ ok: true });

  const name = readField(payload.name);
  const email = readField(payload.email);
  const property = readField(payload.property);

  if (!name || !property || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Please fill in every field with a valid email address." }, { status: 400 });
  }

  const clientIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(clientIp)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  const settings = await getSiteSettings();
  // The client can redirect leads by editing Contact email in the Studio.
  const recipient = process.env.LEAD_RECIPIENT_EMAIL || settings.contactEmail;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) {
    console.warn(
      `[demo] SMTP is not configured — lead not emailed. name=${name} email=${email} property=${property}`,
    );
    // Locally this keeps the form testable; in production a silently dropped
    // lead is worse than an error the visitor can act on.
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Email delivery is not configured." }, { status: 503 });
    }
    return NextResponse.json({ ok: true, delivered: false });
  }

  const port = Number(SMTP_PORT ?? 587);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    // 465 is implicit TLS; 587 upgrades via STARTTLS.
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  });

  try {
    await transport.sendMail({
      from: SMTP_FROM || SMTP_USER,
      to: recipient,
      // So hitting Reply in the inbox writes straight back to the lead.
      replyTo: `${name} <${email}>`,
      subject: `Demo request — ${property}`,
      text: [`Name: ${name}`, `Email: ${email}`, `Property: ${property}`, "", `Received ${new Date().toISOString()}`].join(
        "\n",
      ),
    });
  } catch (error) {
    console.error("[demo] failed to send lead email:", error);
    return NextResponse.json({ error: "Could not send your request." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, delivered: true });
}
