'use client';
import { useState, type ReactNode } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, ImageIcon, ChevronLeft, ChevronRight } from "lucide-react";

export interface Flyer {
    src: string;
    alt?: string;
    title?: string;
}

interface FlyerModalProps {
    trigger?: ReactNode;
    flyers: Flyer[];
    eventTitle?: string;
}

/**
 * FlyerModal
 * ----------
 * Shows one or two event flyers in a single dialog.
 * - 1 flyer  -> plain image view
 * - 2 flyers -> simple prev/next toggle with a title + dot indicator
 *
 * Usage:
 * <FlyerModal
 *   trigger={<Button variant="outline" size="sm">View Flyer(s)</Button>}
 *   flyers={[
 *     { src: "/flyers/union-community-lay-day.jpg", alt: "Union Community AME Lay Day 2026", title: "Lay Workshop & Worship" },
 *     { src: "/flyers/mount-zion-annual-day.png", alt: "Mount Zion AME Lay Annual Day 2026", title: "Lay Annual Day" },
 *   ]}
 * />
 *
 * If you only have one flyer for an event, just pass an array with one item —
 * the nav arrows / dots automatically hide.
 */
export function FlyerModal({ trigger, flyers = [], eventTitle }: FlyerModalProps) {
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    if (!flyers.length) return null;

    const hasMultiple = flyers.length > 1;
    const current = flyers[index];

    const goPrev = () => setIndex((i) => (i === 0 ? flyers.length - 1 : i - 1));
    const goNext = () => setIndex((i) => (i === flyers.length - 1 ? 0 : i + 1));

    return (
        <>
            {/* Trigger — clone-free, just wrap whatever button/link is passed in */}
            <span onClick={() => setOpen(true)} className="inline-block cursor-pointer">
                {trigger ?? (
                    <Button variant="outline" size="sm" className="gap-2">
                        <ImageIcon className="h-4 w-4" />
                        View Flyer{hasMultiple ? "s" : ""}
                    </Button>
                )}
            </span>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-w-2xl p-0 overflow-hidden bg-white">
                    <DialogHeader className="px-6 pt-6 pb-2">
                        <DialogTitle className="text-[#1B365D] text-lg font-semibold">
                            {eventTitle || current?.title || "Event Flyer"}
                        </DialogTitle>
                        {current?.title && eventTitle && (
                            <p className="text-sm text-gray-500">{current.title}</p>
                        )}
                    </DialogHeader>

                    {/* Image stage */}
                    <div className="relative bg-gray-100 flex items-center justify-center max-h-[75vh] overflow-y-auto">
                        {hasMultiple && (
                            <button
                                onClick={goPrev}
                                aria-label="Previous flyer"
                                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white rounded-full p-2 shadow-md transition-colors"
                            >
                                <ChevronLeft className="h-5 w-5 text-[#1B365D]" />
                            </button>
                        )}

                        <img
                            src={current.src}
                            alt={current.alt || eventTitle || "Flyer"}
                            className="w-full h-auto object-contain"
                        />

                        {hasMultiple && (
                            <button
                                onClick={goNext}
                                aria-label="Next flyer"
                                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white rounded-full p-2 shadow-md transition-colors"
                            >
                                <ChevronRight className="h-5 w-5 text-[#1B365D]" />
                            </button>
                        )}
                    </div>

                    {/* Footer: dots + download */}
                    <div className="flex items-center justify-between px-6 py-4 border-t bg-white">
                        {hasMultiple ? (
                            <div className="flex items-center gap-2">
                                {flyers.map((f, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setIndex(i)}
                                        aria-label={`Show flyer ${i + 1}`}
                                        className={`h-2.5 rounded-full transition-all ${
                                            i === index
                                                ? "w-6 bg-[#D4AF37]"
                                                : "w-2.5 bg-gray-300 hover:bg-gray-400"
                                        }`}
                                    />
                                ))}
                            </div>
                        ) : (
                            <span />
                        )}

                        <a
                            href={current.src}
                            download
                            className="inline-flex items-center gap-2 text-sm font-medium text-[#1B365D] hover:text-[#D4AF37] transition-colors"
                        >
                            <Download className="h-4 w-4" />
                            Save Image
                        </a>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}