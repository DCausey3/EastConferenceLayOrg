'use client';

import { useEffect, useState } from "react";
import { getSeason, type Season } from "@/lib/liturgical";

const THEMES = [
    { name: "Hope", color: "bg-purple-400" },
    { name: "Peace", color: "bg-purple-400" },
    { name: "Joy", color: "bg-pink-300" },
    { name: "Love", color: "bg-purple-400" },
];

export function AdventSeason() {
    const [season, setSeason] = useState<Season>(null);

    useEffect(() => {
        const updateSeason = () => setSeason(getSeason());
        updateSeason();

        const timer = window.setInterval(updateSeason, 60 * 60 * 1000);
        return () => window.clearInterval(timer);
    }, []);

    if (!season) return null;

    const isAdvent = season.name === "advent";
    const lit = isAdvent ? season.week : 4;

    return (
        <div className="w-full rounded-2xl border border-[#D4AF37]/25 bg-[#0E1F36]/35 p-5 text-left shadow-lg backdrop-blur-sm md:p-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
                <div className="max-w-2xl">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
                        {isAdvent ? `Advent · Week ${season.week}` : "Christmas Season"}
                    </p>
                    <h2 id="season-heading" className="text-xl font-bold leading-snug text-[#F3EEDD] md:text-2xl" style={{ fontFamily: "Lora, serif" }}>
                        {isAdvent ? "A Season of Hope, Joy, and the Light of Christ" : "Glory to God in the Highest"}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">
                        {isAdvent
                            ? "May hope, peace, joy, and love guide our worship, fellowship, and service to our neighbors."
                            : "Merry Christmas from the East Conference Lay Organization. May the joy of Christ's birth carry us into the new year."}
                    </p>
                </div>

                <div
                    className="flex shrink-0 items-end justify-center gap-3 md:gap-4"
                    role="img"
                    aria-label={
                        isAdvent
                            ? `${lit} of 4 Advent candles lit`
                            : "All four Advent candles lit for the Christmas season"
                    }
                >
                    {THEMES.map((theme, index) => {
                        const litCandle = index < lit;

                        return (
                            <div key={theme.name} className="flex flex-col items-center">
                                <div className="relative mb-1 h-5 w-4">
                                    {litCandle && (
                                        <div className="advent-flame absolute inset-0 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-gradient-to-t from-orange-400 via-yellow-300 to-yellow-100 shadow-[0_0_16px_5px_rgba(212,175,55,0.45)]" />
                                    )}
                                </div>
                                <div className={`h-12 w-4 rounded-t-sm ${litCandle ? theme.color : "bg-white/20"}`} />
                                <span className="mt-2 text-[9px] font-semibold uppercase tracking-widest text-[#F3EEDD]">
                                    {theme.name}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
