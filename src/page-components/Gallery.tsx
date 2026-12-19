'use client';
import { useState, useEffect, useCallback, SetStateAction} from "react";
import {X, ChevronLeft, ChevronRight, Upload} from "lucide-react";
import {Button} from "@/components/ui/button";
import Link from "next/link";


const CATEGORIES = [
    {key: "all", label: "All Photos"},
    {key: "convention", label: "Lay Convention"},
    {key: "eastconf", label: "East Conference"},
    {key: "worship", label: "Worship"},
    {key: "leadership", label: "Leadership"},
    {key: "youth", label: "Youth"},
];

// ─── Add your real photos here ───────────────────────────────────────────────
// src: path relative to /public  e.g. "/gallery/convention-2025-01.jpg"
// span: "tall" | "wide" | "normal" — controls masonry visual weight
const photos = [
    {
        src: "/EastConferencePresident.jpg",
        category: "eastconf",
        label: "East Conference",
        title: "President Nicholas Causey at the Alachua County Sleeping Bag Giveaway",
        span: "normal"
    },
    {
        src: "/EastConferenceFiancialSecretary.jpg",
        category: "eastconf",
        label: "East Conference",
        title: "Alachua County Community Sleeping Bag Giveaway",
        span: "normal"
    },
    {
        src: "/EastConferenceFinacialSeceratry.jpg",
        category: "eastconf",
        label: "East Conference",
        title: "Financial Secretary Filicia Fair Serves the Community",
        span: "normal"
    },
    {
        src: "/AlachuaCentralPresidentReciviengAward.png",
        category: "leadership",
        label: "Leadership",
        title: "Alachua Central President Sharon Causey Receives an Award",
        span: "normal"
    },
    {
        src: "/AlachuaCentralPresidentAwarded.png",
        category: "leadership",
        label: "Leadership",
        title: "Award Recognizing Sharon Causey’s Dedicated Support",
        span: "normal"
    },
    {src: "/convention1.jpg", category: "convention", label: "Lay Convention", title: "Opening Worship", span: "tall"},
    {
        src: "/convention2.jpg",
        category: "convention",
        label: "Lay Convention",
        title: "Day 1 of Lay Convention",
        span: "tall"
    },
    {src: "/convention3.jpg", category: "convention", label: "Lay Convention", title: "firesideChat", span: "tall"},
    {src: "/convention4.jpg", category: "convention", label: "Lay Convention", title: "firesideChat", span: "tall"},
    {
        src: "/convention5.jpg",
        category: "convention",
        label: "Lay Convention",
        title: "Day 1 of Lay Convention",
        span: "tall"
    },
    {src: "/convention6.jpg", category: "convention", label: "Lay Convention", title: "Members of Lay", span: "tall"},
    {src: "/convention7.jpg", category: "convention", label: "Lay Convention", title: "Opening Worship", span: "tall"},
    {src: "/convention8.jpg", category: "convention", label: "Lay Convention", title: "Opening Worship", span: "tall"},
    {src: "/convention9.jpg", category: "convention", label: "Lay Convention", title: "Opening Worship", span: "tall"},
    {
        src: "/convention10.jpg",
        category: "convention",
        label: "Lay Convention",
        title: "Opening Worship Presiding Elder Yates",
        span: "tall"
    }


//     { src: "/gallery/placeholder.jpg", category: "worship",    label: "Worship",          title: "Sunday Morning Service",               span: "normal" },
//     { src: "/gallery/placeholder.jpg", category: "eastconf",   label: "East Conference",  title: "Convention Delegates",                 span: "tall" },
//     { src: "/gallery/placeholder.jpg", category: "leadership", label: "Leadership",       title: "Bishop Zanders Addresses the District",span: "normal" },
//     { src: "/gallery/placeholder.jpg", category: "youth",      label: "Youth",            title: "Youth Leadership Workshop",            span: "normal" },
//     { src: "/gallery/placeholder.jpg", category: "convention", label: "Lay Convention",   title: "Workshop Session",                     span: "normal" },
//     { src: "/gallery/placeholder.jpg", category: "worship",    label: "Worship",          title: "Mass Choir Performance",               span: "tall" },
//     { src: "/gallery/placeholder.jpg", category: "eastconf",   label: "East Conference",  title: "Fireside Chat with Presiding Elders",  span: "normal" },
//     { src: "/gallery/placeholder.jpg", category: "leadership", label: "Leadership",       title: "Executive Board Meeting",              span: "normal" },
//     { src: "/gallery/placeholder.jpg", category: "youth",      label: "Youth",            title: "Youth Praise Dance",                   span: "tall" },
//     { src: "/gallery/placeholder.jpg", category: "convention", label: "Lay Convention",   title: "Delegate Roll Call",                   span: "normal" },
//     { src: "/gallery/placeholder.jpg", category: "worship",    label: "Worship",          title: "Prayer Service",                       span: "normal" },
];

// ─────────────────────────────────────────────────────────────────────────────

export function Gallery() {
    const [activeFilter, setActiveFilter] = useState("all");
    const [lightboxIndex, setLightboxIndex] =  useState<number | null>(null);

    const visible = activeFilter === "all"
        ? photos
        : photos.filter(p => p.category === activeFilter);

    const openLightbox = (i: number) => setLightboxIndex(i);
    const closeLightbox = () => setLightboxIndex(null);

    const prev = useCallback(() => {
        setLightboxIndex(i => i === null ? 0 : (i - 1 + visible.length) % visible.length);
    }, [visible.length]);

    const next = useCallback(() => {
        setLightboxIndex(i => i === null ? 0 : (i + 1) % visible.length);
    }, [visible.length]);

    useEffect(() => {
        const onKey = (e: { key: string; }) => {
            if (lightboxIndex === null) return;
            if (e.key === "Escape")      closeLightbox();
            if (e.key === "ArrowLeft")   prev();
            if (e.key === "ArrowRight")  next();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [lightboxIndex, prev, next]);

    // Reset lightbox index when filter changes
    useEffect(() => { setLightboxIndex(null); }, [activeFilter]);

    return (
        <section className="min-h-screen bg-gray-50">

            {/* ── Header ── */}
            <div className="bg-[#1B365D] py-16 px-4 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#D4AF37]/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
                <div className="relative z-10 max-w-2xl mx-auto">
                    <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em] mb-3">
                        East Conference Lay Organization
                    </p>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "Lora, serif" }}>
                        Photo Gallery
                    </h1>
                    <p className="text-white/70 text-base leading-relaxed">
                        Moments of worship, fellowship, and service across the East Conference.
                    </p>
                    <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
                </div>
            </div>

            {/* ── Filter Bar ── */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
                <div className="max-w-6xl mx-auto px-4 flex gap-0 overflow-x-auto">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat.key}
                            onClick={() => setActiveFilter(cat.key)}
                            className={`px-5 py-4 text-xs font-bold uppercase tracking-widest whitespace-nowrap border-b-2 transition-all ${
                                activeFilter === cat.key
                                    ? "border-[#D4AF37] text-[#1B365D]"
                                    : "border-transparent text-gray-400 hover:text-[#1B365D]"
                            }`}
                        >
                            {cat.label}
                            {activeFilter === cat.key && cat.key !== "all" && (
                                <span className="ml-2 bg-[#D4AF37]/15 text-[#D4AF37] text-[10px] px-2 py-0.5 rounded-full">
                  {visible.length}
                </span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Masonry Grid ── */}
            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-3">
                    {visible.map((photo, i) => (
                        <div
                            key={`${photo.category}-${i}`}
                            onClick={() => openLightbox(i)}
                            className="break-inside-avoid mb-3 relative group cursor-pointer rounded-lg overflow-hidden"
                        >
                            <img
                                src={photo.src}
                                alt={photo.title}
                                className="w-full block transition-transform duration-300 group-hover:scale-[1.03]"
                                loading="lazy"
                            />
                            {/* Hover overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex flex-col justify-end p-4">
                                <p className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest mb-1">
                                    {photo.label}
                                </p>
                                <p className="text-white text-sm font-semibold leading-tight">
                                    {photo.title}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {visible.length === 0 && (
                    <div className="text-center py-24 text-gray-400">
                        <p className="text-lg mb-2">No photos yet for this category.</p>
                        <p className="text-sm">Check back after upcoming events!</p>
                    </div>
                )}
            </div>

            {/* ── Submit CTA ── */}
            <div className="max-w-6xl mx-auto px-4 pb-16">
                <div className="bg-[#1B365D] rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
                    <div className="relative z-10 text-center md:text-left">
                        <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                            <Upload className="h-4 w-4 text-[#D4AF37]" />
                            <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest">
                Share Your Moments
              </span>
                        </div>
                        <h3 className="text-white text-xl font-bold mb-2" style={{ fontFamily: "Lora, serif" }}>
                            Have photos to share?
                        </h3>
                        <p className="text-white/70 text-sm max-w-md leading-relaxed">
                            Members and delegates can submit photos from East Conference events
                            to be featured in the gallery. Contact our PR committee.
                        </p>
                    </div>
                    <Link href="/#contact" className="relative z-10 shrink-0">
                        <Button className="bg-[#D4AF37] hover:bg-[#B8941F] text-[#1B365D] font-bold px-8 py-3 text-sm">
                            Submit Photos
                        </Button>
                    </Link>
                </div>
            </div>

            {/* ── Lightbox ── */}
            {lightboxIndex !== null && (
                <div
                    className="fixed inset-0 bg-black/92 z-50 flex items-center justify-center p-4"
                    onClick={closeLightbox}
                >
                    <div
                        className="relative max-w-4xl w-full"
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Close */}
                        <button
                            onClick={closeLightbox}
                            className="absolute -top-10 right-0 text-white/70 hover:text-white transition-colors"
                        >
                            <X className="h-7 w-7" />
                        </button>

                        {/* Prev */}
                        <button
                            onClick={prev}
                            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 text-white/60 hover:text-white transition-colors hidden md:block"
                        >
                            <ChevronLeft className="h-10 w-10" />
                        </button>

                        {/* Image */}
                        <img
                            src={visible[lightboxIndex].src}
                            alt={visible[lightboxIndex].title}
                            className="w-full max-h-[75vh] object-contain rounded-lg block"
                        />

                        {/* Next */}
                        <button
                            onClick={next}
                            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 text-white/60 hover:text-white transition-colors hidden md:block"
                        >
                            <ChevronRight className="h-10 w-10" />
                        </button>

                        {/* Caption */}
                        <div className="text-center mt-5">
                            <p className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest mb-1">
                                {visible[lightboxIndex].label}
                            </p>
                            <p className="text-white text-base" style={{ fontFamily: "Lora, serif" }}>
                                {visible[lightboxIndex].title}
                            </p>
                            <p className="text-white/40 text-xs mt-2">
                                {lightboxIndex + 1} / {visible.length}
                            </p>
                        </div>

                        {/* Mobile nav */}
                        <div className="flex justify-center gap-4 mt-4 md:hidden">
                            <button onClick={prev} className="text-white/60 hover:text-white">
                                <ChevronLeft className="h-8 w-8" />
                            </button>
                            <button onClick={next} className="text-white/60 hover:text-white">
                                <ChevronRight className="h-8 w-8" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}