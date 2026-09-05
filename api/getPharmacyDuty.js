import * as cheerio from "cheerio";

const DISTRICT = "SUTA07";
const PAGE_ID = "81502";

export async function getPharmacyDuty({ day, month, year }) {
    const sourceUrl =
        "https://www.e-vuc.sk/e-vuc/pre-prevadzkovatelov-lekarni/" +
        "rozpisy-lekarenskej-pohotovostnej-sluzby.html" +
        `?page_id=${PAGE_ID}` +
        `&MESIAC=${month}` +
        `&OKRES=${DISTRICT}` +
        `&ROK=${year}`;

    const response = await fetch(sourceUrl, {
        headers: {
            "User-Agent": "LekarenVitalisBot/1.0",
        },
    });

    if (!response.ok) {
        throw new Error(
            `e-VUC returned status ${response.status}`
        );
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const targetDate = `${day}.${month}.${year}`;

    const pharmacies = [];

    $("tr").each((_, row) => {
        const cells = $(row)
            .find("td")
            .map((_, cell) =>
                $(cell)
                    .text()
                    .replace(/\s+/g, " ")
                    .trim()
            )
            .get();

        if (cells.length < 5) return;

        const rowDate = cells[0];

        if (rowDate !== targetDate) return;

        const name = cells[1];
        const address = cells[2];
        const time = cells[4];

        if (!name || !address || !time) return;

        pharmacies.push({
            name,
            address,
            time,
        });
    });

    return {
        date: targetDate,
        district: "Trnava",
        pharmacies,
        source: sourceUrl,
    };
}