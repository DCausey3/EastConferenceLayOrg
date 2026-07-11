// src/page-components/EldersAppreciationModal.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CHURCH_NAME = 'SpringHill Missionary Baptist Church';
const CHURCH_ADDRESS = '120 SE Williston Rd, Gainesville, FL 32641';
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${CHURCH_NAME}, ${CHURCH_ADDRESS}`
)}`;

export function EldersAppreciationModal() {
    const [isOpen, setIsOpen] = useState(false);
    const scrollableRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const timer = setTimeout(() => setIsOpen(true), 600);
        return () => clearTimeout(timer);
    }, []);

    // Lock scroll on both <html> and <body> while modal is open
    useEffect(() => {
        if (!isOpen) return;

        const scrollY = window.scrollY;
        const html = document.documentElement;
        const body = document.body;

        const prevHtmlOverflow = html.style.overflow;
        const prevBodyOverflow = body.style.overflow;
        const prevBodyPosition = body.style.position;
        const prevBodyTop = body.style.top;
        const prevBodyWidth = body.style.width;

        html.style.overflow = 'hidden';
        body.style.overflow = 'hidden';
        body.style.position = 'fixed';
        body.style.top = `-${scrollY}px`;
        body.style.width = '100%';

        return () => {
            html.style.overflow = prevHtmlOverflow;
            body.style.overflow = prevBodyOverflow;
            body.style.position = prevBodyPosition;
            body.style.top = prevBodyTop;
            body.style.width = prevBodyWidth;
            window.scrollTo(0, scrollY);
        };
    }, [isOpen]);

    // Block touchmove on the backdrop itself, but allow it inside the scrollable content
    useEffect(() => {
        if (!isOpen) return;

        const preventBackdropTouch = (e: TouchEvent) => {
            if (scrollableRef.current && !scrollableRef.current.contains(e.target as Node)) {
                e.preventDefault();
            }
        };

        document.addEventListener('touchmove', preventBackdropTouch, { passive: false });
        return () => document.removeEventListener('touchmove', preventBackdropTouch);
    }, [isOpen]);

    const handleClose = () => {
        setIsOpen(false);
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
            onClick={handleClose}
        >
            <div
                className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button
                    onClick={handleClose}
                    aria-label="Close"
                    className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-[#1B365D] shadow-md hover:bg-white transition-colors"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="grid md:grid-cols-2">
                    {/* Flyer Image */}
                    <div className="relative bg-[#1B365D]">
                        <img
                            src="/ACLO/EldersAppreciationPhoto.png"
                            alt="Presiding Elder Tony D. Hansberry and Consultant Kathi S. Hansberry"
                            className="w-full h-full object-cover"
                            style={{ minHeight: '320px', objectPosition: 'center' }}
                        />
                    </div>

                    {/* Details & CTA */}
                    <div
                        ref={scrollableRef}
                        className="p-8 md:p-10 flex flex-col justify-center bg-white max-h-[80vh] overflow-y-auto overscroll-contain"
                    >
                        <p className="uppercase text-[#D4AF37] text-sm tracking-widest font-semibold mb-2">
                            Special Event
                        </p>
                        <h2 className="text-3xl font-bold text-[#1B365D] mb-4">
                            Elder's Appreciation
                        </h2>
                        <p className="text-gray-700 leading-relaxed mb-6">
                            Join us as we honor our elder of the Alachua-Central District for their
                            years of faithful service and leadership. Registration includes General
                            Admission and Sponsorship options.
                        </p>

                        <div className="space-y-3 mb-6 text-sm text-gray-600">
                            <p className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-primary" />
                                Saturday, August 15, 2026 · 5:00 PM EST
                            </p>

                         <a   href={MAPS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start gap-2 hover:text-[#1B365D] transition-colors group"
                            >
                            <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>
                                    <span className="block font-medium text-gray-800 group-hover:underline">
                                        {CHURCH_NAME}
                                    </span>
                                    <span className="block group-hover:underline">
                                        {CHURCH_ADDRESS}
                                    </span>
                                </span>
                        </a>
                    </div>


                 <a   href="https://alachuacentraldistrictlayorgan.regfox.com/elders-appreciation"
                    target="_blank"
                    rel="noopener noreferrer"
                    >
                    <Button size="lg" className="w-full md:w-auto px-8">
                        Register Now
                    </Button>
                </a>
            </div>
        </div>
</div>
</div>
);
}