// src/page-components/EldersAppreciationModal.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { X, Calendar, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';

const CHURCH_NAME = 'SpringHill Missionary Baptist Church';
const CHURCH_ADDRESS = '120 SE Williston Rd, Gainesville, FL 32641';
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${CHURCH_NAME}, ${CHURCH_ADDRESS}`
)}`;

export function EldersAppreciationModal() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 600);
        return () => clearTimeout(timer);
    }, []);

    // Lock background page scroll while modal is open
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

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain p-4 py-8 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
        >
            <div className="flex min-h-full items-center justify-center">
                <div
                    className="relative flex flex-col md:flex-row w-full max-w-5xl overflow-hidden bg-white rounded-xl shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >

                    {/* Close Button */}
                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 md:bg-gray-100 md:hover:bg-gray-200 rounded-full transition-colors"
                    >
                        <X size={20} className="text-white md:text-gray-600" />
                    </button>

                    {/* Left Side — Flyer Photo Panel */}
                    <div
                        className="w-full md:w-[45%] relative flex items-center justify-center overflow-hidden min-h-[280px] md:min-h-0"
                        style={{ background: '#1B365D' }}
                    >
                        <img
                            src="/ACLO/EldersAppreciationPhoto.png"
                            alt="Presiding Elder Tony D. Hansberry and Consultant Kathi S. Hansberry"
                            className="w-full h-full object-cover"
                            style={{ objectPosition: 'center' }}
                        />
                    </div>

                    {/* Right Side: Details & Actions */}
                    <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
                        <p className="uppercase text-[#D4AF37] text-xs tracking-widest font-semibold mb-2">
                            Special Event
                        </p>
                        <h2
                            className="text-2xl font-bold text-[#1B365D] mb-2"
                            style={{ fontFamily: 'Lora, serif' }}
                        >
                            Elder's Appreciation
                        </h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Join us as we honor our elder of the Alachua-Central District for their years of
                            faithful service and leadership. Registration includes General Admission and
                            Sponsorship options.
                        </p>

                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-3 text-sm text-gray-700">
                                <Calendar size={18} className="text-[#D4AF37] shrink-0" />
                                <span>Saturday, August 15, 2026 · 5:00 PM EST</span>
                            </div>

                            <a  href={MAPS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start gap-3 text-sm text-gray-700 hover:text-[#1B365D] transition-colors group"
                            >
                                <MapPin size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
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

                        <div className="flex flex-col gap-3">

                            <a   href="https://alachuacentraldistrictlayorgan.regfox.com/elders-appreciation"
                                 target="_blank"
                                 rel="noopener noreferrer"
                            >
                                <Button
                                    className="w-full bg-[#1B365D] hover:bg-[#D4AF37] hover:text-[#1B365D] py-6 text-lg rounded-xl transition-all shadow-lg"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Register Now
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}