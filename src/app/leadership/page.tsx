import Link from "next/link";
import { officers } from "@/data/officers";
import { OfficerCard } from "@/components/OfficerCard";

export const metadata = {
    title: "Leadership | East Conference Lay Organization",
    description: "Meet the Executive Board, directors, and district presidents of the East Conference Lay Organization.",
};

const groups = [
    { key: "executive", title: "Executive Officers" },
    { key: "directors", title: "Directors & Representatives" },
    { key: "districts", title: "District Presidents" },
] as const;

export default function LeadershipPage() {
    const vacantPositions = officers.filter((officer) => officer.isVacant);

    return (
        <section className="bg-gray-50 pb-20">
            <div className="bg-[#1B365D] px-4 py-16 text-center text-white">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
                    East Conference Lay Organization
                </p>
                <h1 className="text-4xl font-bold md:text-5xl" style={{ fontFamily: "Lora, serif" }}>
                    Our Leadership
                </h1>
            </div>
            <div className="mx-auto max-w-6xl space-y-16 px-4 pt-14">
                {groups.map((group) => {
                    const groupOfficers = officers.filter(
                        (officer) => officer.group === group.key && !officer.isVacant,
                    );

                    return (
                        <div key={group.key}>
                            <h2 className="mb-6 border-b border-[#D4AF37]/50 pb-2 text-2xl font-bold text-[#1B365D]" style={{ fontFamily: "Lora, serif" }}>
                                {group.title}
                            </h2>
                            <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
                                {groupOfficers.map((officer) => (
                                    <OfficerCard
                                        key={`${officer.district ?? ""}-${officer.title}`}
                                        officer={officer}
                                    />
                                ))}
                            </div>
                        </div>
                    );
                })}
                {vacantPositions.length > 0 && (
                    <div className="rounded-2xl border border-dashed border-[#1B365D]/30 bg-white p-8 text-center">
                        <h2 className="text-xl font-bold text-[#1B365D]">Open Positions</h2>
                        <p className="mt-2 text-gray-600">
                            {vacantPositions.map((officer) => officer.title).join(" · ")}
                        </p>
                        <Link href="/#contact" className="mt-4 inline-block font-semibold text-[#1B365D] underline">
                            Interested in serving? Contact us
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
