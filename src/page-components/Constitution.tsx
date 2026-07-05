// components/Constitution.tsx
"use client";
import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { constitutionSections } from "../data/constitution";

const pdfUrl = "https://eastconferencelay.org/pdfs/East%20Conference%20Lay%20Constitution%20and%20Bylaws.pdf";

export function Constitution() {
    const [activeId, setActiveId] = useState(constitutionSections[0].id);
    const active = constitutionSections.find((s) => s.id === activeId)!;

    return (
        <section id="Docs" className="py-24 bg-white">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 border-b border-gray-200 pb-8">
                    <div>
                        <div className="inline-flex items-center gap-2 text-[#004a99] font-semibold mb-3">
                            <FileText size={18} />
                            Official Governing Document
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                            Constitution &amp; By-Laws
                        </h2>
                        <p className="text-gray-600 mt-4 max-w-2xl">
                            The official Constitution and By-Laws of the East Conference Lay Organization of the Eleventh Episcopal District.
                        </p>
                    </div>

                    <a
                        href={pdfUrl}
                        download
                        className="inline-flex items-center gap-2 shrink-0 bg-[#004a99] text-white hover:bg-[#003b7a] px-5 py-2.5 rounded-xl transition text-sm font-medium"
                    >
                        <Download size={16} />
                        Download PDF
                    </a>
                </div>

                <div className="grid md:grid-cols-[260px_1fr] gap-8">
                    <nav className="md:border-r md:border-gray-200 md:pr-6">
                        <div className="flex flex-col gap-1 md:sticky md:top-24 max-h-[70vh] overflow-y-auto">
                            {constitutionSections.map((s) => (
                                <button
                                    key={s.id}
                                    onClick={() => setActiveId(s.id)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                                        s.id === activeId
                                            ? "bg-[#004a99]/10 text-[#004a99] font-medium"
                                            : "text-gray-600 hover:bg-gray-50"
                                    }`}
                                >
                                    {s.title}
                                </button>
                            ))}
                        </div>
                    </nav>

                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">{active.title}</h3>
                        <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                            {active.content}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}