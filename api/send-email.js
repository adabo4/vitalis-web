import nodemailer from "nodemailer";
import {
    contactRateLimiter,
    getClientIp,
} from "../src/utils/rateLimiter.js";

function escapeHtml(value = "") {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed",
        });
    }

    try {
        const { name, email, message, company } = req.body;

        if (company?.trim()) {
            return res.status(200).json({ success: true });
        }

        if (!name?.trim() || !email?.trim() || !message?.trim()) {
            return res.status(400).json({
                error: "Chýbajú povinné údaje.",
            });
        }

        const ip = getClientIp(req);

        const rateLimitResult =
            await contactRateLimiter.limit(`contact:${ip}`);

        if (!rateLimitResult.success) {
            return res.status(429).json({
                error: "Príliš veľa správ. Skúste to znova o niekoľko minút.",
            });
        }



        const transporter = nodemailer.createTransport({
            service: "gmail",

            auth: {
                type: "OAuth2",
                user: process.env.GMAIL_USER,
                clientId: process.env.GOOGLE_CLIENT_ID,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET,
                refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
            },
        });

        await transporter.sendMail({
            from: `"Web Lekáreň Vitalis" <${process.env.GMAIL_USER}>`,

            to: process.env.GMAIL_USER,

            replyTo: email,

            subject: `Správa z webu – ${name}`,

            text: `
Meno: ${name}
Email: ${email}

Správa:
${message}
      `,

            html: `
        <h2>Nová správa z webu</h2>

        <p>
          <strong>Meno:</strong>
          ${escapeHtml(name)}
        </p>

        <p>
          <strong>Email:</strong>
          ${escapeHtml(email)}
        </p>

        <p><strong>Správa:</strong></p>

        <p>
          ${escapeHtml(message).replaceAll("\n", "<br>")}
        </p>
      `,
        });

        return res.status(200).json({
            success: true,
        });
    } catch (error) {
        console.error("Send email error:", error);

        return res.status(500).json({
            error: "Email sa nepodarilo odoslať.",
        });
    }
}