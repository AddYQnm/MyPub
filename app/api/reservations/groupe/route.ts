import { NextResponse } from "next/server";

const TYPES: Record<string, string> = {
  anniversaire: "Anniversaire",
  entreprise: "Entreprise",
  autre: "Autre événement",
};

export async function POST(req: Request) {
  const body = await req.json();

  // Honeypot : on répond OK sans rien envoyer
  if (body.website) return NextResponse.json({ ok: true });

  const { eventType, date, time, guests, name, company, phone, email, message } =
    body;

  if (
    !TYPES[eventType] ||
    !date ||
    !time ||
    !guests ||
    !name ||
    !phone ||
    !email ||
    !message
  ) {
    return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
  }

  if (eventType === "entreprise" && !company) {
    return NextResponse.json({ error: "Entreprise manquante" }, { status: 400 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "MY PUB <reservations@votre-domaine.fr>",
      to: process.env.RESERVATION_TO_EMAIL,
      reply_to: email,
      subject: `Événement ${TYPES[eventType]} – ${date} – ${guests} pers. – ${name}`,
      text: [
        `Type : ${TYPES[eventType]}`,
        `Date : ${date}`,
        `Heure : ${time}`,
        `Personnes : ${guests}`,
        `Nom : ${name}`,
        `Entreprise : ${company || "—"}`,
        `Téléphone : ${phone}`,
        `E-mail : ${email}`,
        "",
        "Message :",
        message,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Envoi impossible" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}