import Link from "next/link";
import { officers } from "@/data/officers";
import { OfficerCard } from "./OfficerCard";

export function LeadershipPreview() {
    const featuredOfficers = officers.filter((officer) => officer.featured && !officer.isVacant);

    return (
        <section id="officers" className="bg-white py-16">
            <div className="mx-auto max-w-6xl px-4">
                <div className="mb-10 text-center">
                    <h2 className="text-3xl font-bold text-[#1B365D] md:text-4xl" style={{ fontFamily: "Lora, serif" }}>
                        Our Leadership
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-gray-600">
                        The Executive Board serving the East Conference Lay Organization.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
                    {featuredOfficers.map((officer) => (
                        <OfficerCard key={officer.title} officer={officer} />
                    ))}
                </div>
                <div className="mt-10 text-center">
                    <Link
                        href="/leadership"
                        className="inline-block rounded-full bg-[#1B365D] px-8 py-3 text-sm font-semibold uppercase tracking-widest text-white transition hover:bg-[#D4AF37] hover:text-[#1B365D]"
                    >
                        Meet the Full Board
                    </Link>
                </div>
            </div>
        </section>
    );
}
