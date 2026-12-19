import Image from "next/image";
import Link from "next/link";
import { featuredPhotos } from "@/data/gallery";

export function HomeGallery() {
    return (
        <section className="bg-[#F3EEDD]/40 px-4 py-16">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 text-center">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-[#B8962E]">
                        Moments Together
                    </p>
                    <h2 className="text-3xl font-bold text-[#1B365D] md:text-4xl" style={{ fontFamily: "Lora, serif" }}>
                        Life in the East Conference
                    </h2>
                </div>

                <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-3">
                    {featuredPhotos.map((photo, index) => (
                        <Link
                            key={photo.src}
                            href="/gallery"
                            aria-label={`View gallery: ${photo.title}`}
                            className={`group relative overflow-hidden rounded-xl ${
                                index === 0 ? "col-span-2 md:row-span-2" : ""
                            }`}
                        >
                            <Image
                                src={photo.src}
                                alt={photo.title}
                                fill
                                sizes={index === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                        </Link>
                    ))}
                </div>

                <div className="mt-8 text-center">
                    <Link
                        href="/gallery"
                        className="inline-block rounded-full bg-[#1B365D] px-8 py-3 text-sm font-semibold uppercase tracking-widest text-white transition hover:bg-[#D4AF37] hover:text-[#1B365D]"
                    >
                        View Full Gallery
                    </Link>
                </div>
            </div>
        </section>
    );
}
