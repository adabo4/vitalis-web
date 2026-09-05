// api/handoff.js

import { transporter } from "./mailer";

const MAX_MESSAGE_LENGTH = 500;
const MAX_EMAIL_LENGTH = 254;

export default {
    async fetch(request) {
        if (request.method !== "POST") {
            return Response.json(
                { error: "Method not allowed" },
                { status: 405 }
            );
        }

        try {
            const { email, message } = await request.json();

            if (
                typeof email !== "string" ||
                typeof message !== "string" ||
                !email.trim() ||
                !message.trim()
            ) {
                return Response.json(
                    { error: "Chýbajúce údaje." },
                    { status: 400 }
                );
            }

            const cleanEmail = email.trim();
            const cleanMessage = message.trim();

            if (cleanEmail.length > MAX_EMAIL_LENGTH) {
                return Response.json(
                    { error: "Neplatná e-mailová adresa." },
                    { status: 400 }
                );
            }

            if (cleanMessage.length > MAX_MESSAGE_LENGTH) {
                return Response.json(
                    { error: "Správa je príliš dlhá." },
                    { status: 400 }
                );
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(cleanEmail)) {
                return Response.json(
                    { error: "Neplatná e-mailová adresa." },
                    { status: 400 }
                );
            }

            await transporter.sendMail({
                from: `"Vitalis AI asistent" <${process.env.GMAIL_USER}>`,
                to: process.env.GMAIL_USER,
                replyTo: cleanEmail,

                subject: "Otázka pre lekárnika – Vitalis AI asistent",

                text: `
Nová otázka z Vitalis AI asistenta

E-mail zákazníka:
${cleanEmail}

Otázka zákazníka:
${cleanMessage}

---
Správa bola odoslaná prostredníctvom AI asistenta na lekarenvitalis.sk.
        `.trim(),

                html: `
          <h2>Nová otázka pre lekárnika</h2>

          <p>
            <strong>E-mail zákazníka:</strong><br>
            ${escapeHtml(cleanEmail)}
          </p>

          <p>
            <strong>Otázka zákazníka:</strong><br>
            ${escapeHtml(cleanMessage).replace(/\n/g, "<br>")}
          </p>

          <hr>

          <p style="font-size: 12px; color: #666;">
            Správa bola odoslaná prostredníctvom
            Vitalis AI asistenta na lekarenvitalis.sk.
          </p>
        `,
            });

            return Response.json({
                success: true,
            });
        } catch (error) {
            console.error("Handoff email error:", error);

            return Response.json(
                { error: "Správu sa nepodarilo odoslať." },
                { status: 500 }
            );
        }
    },
};

function escapeHtml(value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}