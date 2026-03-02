import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE } from "@/config/site";

type LeadRequest = {
  fullName?: string;
  company?: string;
  need?: string;
  phone?: string;
  email?: string;
};

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const payload = (await request.json()) as LeadRequest;

  const fullName = clean(payload.fullName);
  const company = clean(payload.company);
  const need = clean(payload.need);
  const phone = clean(payload.phone);
  const email = clean(payload.email);

  if (!fullName || !company || !need || !phone || !email) {
    return NextResponse.json({ ok: false, error: "Tous les champs sont requis." }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { ok: false, error: "Service email non configuré (RESEND_API_KEY manquant)." },
      { status: 500 },
    );
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.LEAD_FROM_EMAIL || "onboarding@resend.dev";

  const text = [
    `Nouvelle demande - ${SITE.brand}`,
    "",
    `Nom: ${fullName}`,
    `Société: ${company}`,
    `Besoin: ${need}`,
    `Téléphone: ${phone}`,
    `Email: ${email}`,
  ].join("\n");

  try {
    await resend.emails.send({
      from,
      to: SITE.emailTo,
      subject: `[Lead] ${fullName} - ${company}`,
      text,
      replyTo: email,
    });

    const whatsappText = [
      "Bonjour, nouvelle demande reçue:",
      `Nom: ${fullName}`,
      `Société: ${company}`,
      `Besoin: ${need}`,
      `Téléphone: ${phone}`,
      `Email: ${email}`,
    ].join("\n");

    return NextResponse.json({ ok: true, whatsappText });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Échec d'envoi de l'email.",
      },
      { status: 500 },
    );
  }
}
