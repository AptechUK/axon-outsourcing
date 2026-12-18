import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true, mode: "accepted" });
  }

  const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        mode: "not_configured",
        message:
          "Insights subscription is awaiting provider configuration (NEWSLETTER_WEBHOOK_URL).",
      },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: parsed.data.email,
        source: "axonoutsourcing.com",
        subscribedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, message: "Unable to process subscription right now." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "subscribed",
      message: "Thank you — your email has been registered for Insights updates.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "A temporary connectivity issue occurred." },
      { status: 502 }
    );
  }
}
