import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// I dati arrivano da un modulo pubblico: vanno resi innocui prima di finire nell'HTML dell'email.
function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: NextRequest) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { nome, email, azienda, messaggio, website } = await req.json();

    // Honeypot compilato = bot. Rispondiamo "ok" per non fargli capire che è stato scartato.
    if (website) {
      return NextResponse.json({ success: true });
    }

    if (!nome || !email || !messaggio) {
      return NextResponse.json({ error: "Campi obbligatori mancanti" }, { status: 400 });
    }
    if (
      typeof nome !== "string" || typeof email !== "string" || typeof messaggio !== "string" ||
      (azienda && (typeof azienda !== "string" || azienda.length > 200)) ||
      nome.length > 200 || email.length > 200 || messaggio.length > 5000 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json({ error: "Dati non validi" }, { status: 400 });
    }

    const nomeHtml = escapeHtml(nome);
    const emailHtml = escapeHtml(email);
    const aziendaHtml = azienda ? escapeHtml(azienda) : "";
    const messaggioHtml = escapeHtml(messaggio).replace(/\n/g, "<br>");

    // Resend non lancia eccezioni quando rifiuta l'invio: restituisce l'errore nella risposta.
    const { error } = await resend.emails.send({
      from: "Sito Elisa Moratelli <noreply@elisamoratelli.it>",
      to: "info@elisamoratelli.it",
      replyTo: email,
      subject: `Nuova richiesta da ${nome.replace(/[\r\n]+/g, " ")}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #fff;">
          <h2 style="color: #1C2B3A; margin-bottom: 24px;">Nuova richiesta di contatto</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #6B6B6B; font-size: 14px; width: 120px;">Nome</td>
              <td style="padding: 10px 0; color: #1C2B3A; font-size: 14px; font-weight: bold;">${nomeHtml}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #6B6B6B; font-size: 14px;">Email</td>
              <td style="padding: 10px 0; color: #1C2B3A; font-size: 14px;"><a href="mailto:${emailHtml}" style="color: #d4689a;">${emailHtml}</a></td>
            </tr>
            ${aziendaHtml ? `<tr>
              <td style="padding: 10px 0; color: #6B6B6B; font-size: 14px;">Azienda</td>
              <td style="padding: 10px 0; color: #1C2B3A; font-size: 14px;">${aziendaHtml}</td>
            </tr>` : ""}
            <tr>
              <td style="padding: 10px 0; color: #6B6B6B; font-size: 14px; vertical-align: top;">Messaggio</td>
              <td style="padding: 10px 0; color: #1C2B3A; font-size: 14px; line-height: 1.6;">${messaggioHtml}</td>
            </tr>
          </table>
          <hr style="border: none; border-top: 1px solid #f5dff0; margin: 24px 0;">
          <p style="color: #6B6B6B; font-size: 12px;">Inviato da elisamoratelli.it — Rispondi direttamente a questa email per contattare ${nomeHtml}.</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Errore invio email" }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Resend error:", error);
    return NextResponse.json({ error: "Errore invio email" }, { status: 500 });
  }
}
