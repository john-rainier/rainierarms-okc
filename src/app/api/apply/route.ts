import { NextResponse } from "next/server";
import { Resend } from "resend";
import { APPLY_TO_EMAIL } from "@/lib/site-config";

const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXT = /\.(pdf|docx?)$/i;
const DEFAULT_APPLY_CC_EMAIL = "john@rainierarms.com";

function bad(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

function recipientAddresses(to: string): string[] {
  return to
    .split(",")
    .map((address) => address.trim().toLowerCase())
    .filter(Boolean);
}

function resolveApplyCc(to: string): string | undefined {
  const configured = process.env.APPLY_CC_EMAIL;
  const raw = configured === undefined ? DEFAULT_APPLY_CC_EMAIL : configured.trim();
  const normalized = raw.toLowerCase();
  if (!raw || normalized === "none" || normalized === "false") {
    return undefined;
  }
  if (recipientAddresses(to).includes(normalized)) {
    return undefined;
  }
  return raw;
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Applications are temporarily unavailable. Please call the store." },
      { status: 503 },
    );
  }

  const form = await request.formData();
  const honeypot = String(form.get("company_website") || "").trim();
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  const fullName = String(form.get("fullName") || "").trim();
  const email = String(form.get("email") || "").trim();
  const phone = String(form.get("phone") || "").trim();
  const availability = String(form.get("availability") || "").trim();
  const social = String(form.get("social") || "").trim().slice(0, 300);
  const note = String(form.get("note") || "").trim().slice(0, 2000);
  const resume = form.get("resume");

  if (!fullName || !email || !phone || !availability) {
    return bad("Please complete name, email, phone, and availability.");
  }
  if (!["Full-Time", "Part-Time", "Either"].includes(availability)) {
    return bad("Choose a valid availability option.");
  }
  if (!(resume instanceof File) || resume.size === 0) {
    return bad("Please attach a resume.");
  }
  if (!ALLOWED_EXT.test(resume.name)) {
    return bad("Resume must be a PDF, DOC, or DOCX file.");
  }
  if (resume.size > MAX_BYTES) {
    return bad("Resume must be 10 MB or smaller.");
  }

  const to = process.env.APPLY_TO_EMAIL || APPLY_TO_EMAIL;
  const from = process.env.APPLY_FROM_EMAIL || "Rainier Arms OKC <beth.t@example.com>";
  const cc = resolveApplyCc(to);
  const buffer = Buffer.from(await resume.arrayBuffer());

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      ...(cc ? { cc } : {}),
      replyTo: email,
      subject: `RAOKC application: ${fullName}`,
      text: [
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Availability: ${availability}`,
        `Social / LinkedIn: ${social || "—"}`,
        `Note: ${note || "—"}`,
      ].join("\n"),
      attachments: [
        {
          filename: resume.name,
          content: buffer,
        },
      ],
    });
    if (error) {
      return NextResponse.json(
        { error: "We could not send the application. Please call the store." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "We could not send the application. Please call the store." },
      { status: 502 },
    );
  }
}
