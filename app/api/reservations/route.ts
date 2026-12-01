import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  // Honeypot : on répond OK sans rien envoyer
  if (body.website) return NextResponse.json({ ok: true });

  const { date, time, guests, name, phone, email, message } = body;

  if (!date || !time || !guests || !name || !phone || !email) {
    return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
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
      subject: `Réservation ${date} ${time} – ${guests} pers. – ${name}`,
      text: [
        `Date : ${date}`,
        `Heure : ${time}`,
        `Personnes : ${guests}`,
        `Nom : ${name}`,
        `Téléphone : ${phone}`,
        `E-mail : ${email}`,
        `Message : ${message || "—"}`,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Envoi impossible" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}