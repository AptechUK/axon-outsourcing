import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";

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

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers without leaking details
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true, mode: "accepted" });
  }

  const provider = process.env.CONTACT_EMAIL_PROVIDER?.trim().toLowerCase();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "website@axonoutsourcing.com";
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  // Resend integration path
  if (provider === "resend" && resendApiKey && recipient) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipient],
          reply_to: parsed.data.email,
          subject: `New Website Enquiry — ${parsed.data.serviceInterest} (${parsed.data.company})`,
          text: [
            `Name: ${parsed.data.fullName}`,
            `Work Email: ${parsed.data.email}`,
            `Company: ${parsed.data.company}`,
            `Phone: ${parsed.data.phone || "Not provided"}`,
            `Country: ${parsed.data.country}`,
            `Organisation Type: ${parsed.data.organisationType}`,
            `Service Interest: ${parsed.data.serviceInterest}`,
            "",
            "Message:",
            parsed.data.message,
          ].join("\n"),
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "We could not dispatch your enquiry right now. Please try again later or email us directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "delivered",
        message:
          "Thank you for your enquiry. Our team will respond within one working day.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message:
            "A temporary connectivity issue occurred. Please retry or contact us directly.",
        },
        { status: 502 }
      );
    }
  }

  // Generic webhook / CRM integration path
  if (provider === "webhook" && webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "axonoutsourcing.com",
          submittedAt: new Date().toISOString(),
          ...parsed.data,
          website: undefined,
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "We could not route your enquiry right now. Please try again shortly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "delivered",
        message:
          "Thank you for your enquiry. Our team will respond within one working day.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message:
            "A temporary connectivity issue occurred. Please retry or contact us directly.",
        },
        { status: 502 }
      );
    }
  }

  /**
   * Honest unconfigured state: never pretend an enquiry was delivered
   * when no email provider or CRM webhook has been configured.
   */
  return NextResponse.json(
    {
      ok: false,
      mode: "not_configured",
      message:
        "Your details passed validation, however outbound enquiry delivery is not yet connected in this environment. Please configure CONTACT_EMAIL_PROVIDER in .env (see README.md) before launch.",
    },
    { status: 503 }
  );
}
