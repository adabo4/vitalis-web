import nodemailer from "nodemailer";

function escapeHtml(value = "") {
    return String(value)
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
        const {
            date,
            about,
            price,
            time,
            first_name,
            last_name,
            email,
        } = req.body;

        if (
            !date ||
            !about ||
            !time ||
            !first_name?.trim() ||
            !last_name?.trim() ||
            !email?.trim()
        ) {
            return res.status(400).json({
                error: "Chýbajú povinné údaje.",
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
            from: `"Rezervácie Lekáreň Vitalis" <${process.env.GMAIL_USER}>`,

            to: process.env.GMAIL_USER,

            replyTo: email,

            subject: `Nová rezervácia – ${first_name} ${last_name}`,

            text: `
Nová rezervácia

Vyšetrenie: ${about}
Dátum: ${date}
Čas: ${time}
Cena: ${price}

Meno: ${first_name}
Priezvisko: ${last_name}
Email: ${email}
      `,

            html: `
        <h2>Nová rezervácia</h2>

        <h3>Rezervácia</h3>

        <p>
          <strong>Vyšetrenie:</strong>
          ${escapeHtml(about)}
        </p>

        <p>
          <strong>Dátum:</strong>
          ${escapeHtml(date)}
        </p>

        <p>
          <strong>Čas:</strong>
          ${escapeHtml(time)}
        </p>

        <p>
          <strong>Cena:</strong>
          ${escapeHtml(price)}
        </p>

        <hr>

        <h3>Pacient</h3>

        <p>
          <strong>Meno:</strong>
          ${escapeHtml(first_name)}
        </p>

        <p>
          <strong>Priezvisko:</strong>
          ${escapeHtml(last_name)}
        </p>

        <p>
          <strong>Email:</strong>
          ${escapeHtml(email)}
        </p>
      `,
        });

        return res.status(200).json({
            success: true,
        });
    } catch (error) {
        console.error("Reservation email error:", error);

        return res.status(500).json({
            error: "Rezerváciu sa nepodarilo odoslať.",
        });
    }
}