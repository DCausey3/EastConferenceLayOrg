const DAY_MS = 86_400_000;

export type Season =
    | { name: "advent"; week: 1 | 2 | 3 | 4 }
    | { name: "christmas" }
    | null;

function easternToday(now: Date): number {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        year: "numeric",
        month: "numeric",
        day: "numeric",
    }).formatToParts(now);
    const year = Number(parts.find((part) => part.type === "year")?.value);
    const month = Number(parts.find((part) => part.type === "month")?.value);
    const day = Number(parts.find((part) => part.type === "day")?.value);

    return Date.UTC(year, month - 1, day);
}

export function getSeason(now: Date = new Date()): Season {
    const today = easternToday(now);
    const year = new Date(today).getUTCFullYear();

    for (const seasonYear of [year - 1, year]) {
        const christmas = Date.UTC(seasonYear, 11, 25);
        const christmasDay = new Date(christmas).getUTCDay();
        const fourthSunday = christmas - (christmasDay === 0 ? 7 : christmasDay) * DAY_MS;
        const firstSunday = fourthSunday - 21 * DAY_MS;
        const epiphany = Date.UTC(seasonYear + 1, 0, 6);

        if (today >= firstSunday && today <= epiphany) {
            if (today >= christmas) return { name: "christmas" };

            const week = Math.min(4, Math.floor((today - firstSunday) / (7 * DAY_MS)) + 1);
            return { name: "advent", week: week as 1 | 2 | 3 | 4 };
        }
    }

    return null;
}
