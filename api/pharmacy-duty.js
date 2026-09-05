import { getPharmacyDuty } from "./getPharmacyDuty";

function getBratislavaDate() {
    const formatter = new Intl.DateTimeFormat("sk-SK", {
        timeZone: "Europe/Bratislava",
        year: "numeric",
        month: "numeric",
        day: "numeric",
    });

    const parts = formatter.formatToParts(new Date());

    return {
        day: Number(parts.find((p) => p.type === "day")?.value),
        month: Number(parts.find((p) => p.type === "month")?.value),
        year: Number(parts.find((p) => p.type === "year")?.value),
    };
}

export default {
    async fetch(request) {
        try {
            const url = new URL(request.url);
            const today = getBratislavaDate();

            const day =
                Number(url.searchParams.get("day")) || today.day;

            const month =
                Number(url.searchParams.get("month")) || today.month;

            const year =
                Number(url.searchParams.get("year")) || today.year;

            const result = await getPharmacyDuty({
                day,
                month,
                year,
            });

            return Response.json(result);
        } catch (error) {
            console.error(error);

            return Response.json(
                { error: "Rozpis sa nepodarilo načítať." },
                { status: 500 }
            );
        }
    },
};