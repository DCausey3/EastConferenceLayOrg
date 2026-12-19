import Image from "next/image";
import type { Officer } from "@/data/officers";

function initials(name: string): string {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("");
}

export function OfficerCard({ officer }: { officer: Officer }) {
    return (
        <article className="rounded-xl bg-white p-6 text-center shadow-sm transition hover:shadow-md">
            <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full bg-[#1B365D]">
                {officer.image ? (
                    <Image
                        src={officer.image}
                        alt={officer.name}
                        fill
                        sizes="128px"
                        className="object-cover"
                        style={{ objectPosition: officer.imagePosition ?? "50% 10%" }}
                    />
                ) : (
                    <span className="flex h-full items-center justify-center text-3xl font-bold text-[#D4AF37]">
                        {initials(officer.name)}
                    </span>
                )}
            </div>
            {officer.district && (
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#B8962E]">
                    {officer.district}
                </p>
            )}
            <p className={`${officer.district ? "mt-1" : "mt-4"} text-sm text-gray-500`}>
                {officer.title}
            </p>
            <p className="mt-1 text-lg font-semibold text-[#1B365D]" style={{ fontFamily: "Lora, serif" }}>
                {officer.name}
            </p>
        </article>
    );
}
