import Link from "next/link";

export function Registrations() {
    return (
        <section className="flex min-h-[70vh] items-center bg-white py-20">
            <div className="container mx-auto px-4">
                <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-gray-50 p-8 text-center shadow-sm md:p-12">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#B8962E]">
                        Event Registration
                    </p>
                    <h1 className="text-3xl font-bold text-[#1B365D] md:text-4xl" style={{ fontFamily: "Lora, serif" }}>
                        No Registrations Are Open
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-600">
                        The 2026 event registrations have closed. The 2027 calendar is being finalized, and new registration details will be posted when available.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Link
                            href="/allevents"
                            className="rounded-full bg-[#1B365D] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#D4AF37] hover:text-[#1B365D]"
                        >
                            Browse Event Archive
                        </Link>
                        <Link
                            href="/#contact"
                            className="rounded-full border border-[#1B365D] px-7 py-3 text-sm font-semibold text-[#1B365D] transition hover:bg-[#1B365D] hover:text-white"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
