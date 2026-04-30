import React, { useState, useEffect } from 'react';
import { X, Calendar, MapPin, Banknote } from 'lucide-react';
import { Button } from "./components/ui/button";
import { Link } from "react-router-dom";

export function EventAnnouncementModal() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row w-full max-w-5xl overflow-hidden bg-white rounded-xl shadow-2xl">

                {/* Close Button */}
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 md:bg-gray-100 md:hover:bg-gray-200 rounded-full transition-colors"
                >
                    <X size={20} className="text-white md:text-gray-600" />
                </button>

                {/* Left Side — Decorative Convention Title Panel */}
                <div
                    className="w-full md:w-[45%] relative flex flex-col items-center justify-center overflow-hidden min-h-[280px] md:min-h-0"
                    style={{ background: '#1B365D' }}
                >
                    {/* Decorative background rings */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div style={{
                            width: '340px', height: '340px', borderRadius: '50%',
                            border: '1px solid rgba(212,175,55,0.15)',
                            position: 'absolute'
                        }} />
                        <div style={{
                            width: '260px', height: '260px', borderRadius: '50%',
                            border: '1px solid rgba(212,175,55,0.10)',
                            position: 'absolute'
                        }} />
                        <div style={{
                            width: '180px', height: '180px', borderRadius: '50%',
                            border: '1px solid rgba(212,175,55,0.08)',
                            position: 'absolute'
                        }} />
                    </div>

                    {/* Decorative top rule */}
                    <div className="absolute top-0 left-0 right-0 flex items-center justify-center pt-8 px-10">
                        <div style={{ flex: 1, height: '1px', background: 'rgba(212,175,55,0.35)' }} />
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#D4AF37', margin: '0 10px', flexShrink: 0 }} />
                        <div style={{ flex: 1, height: '1px', background: 'rgba(212,175,55,0.35)' }} />
                    </div>

                    {/* Main text content */}
                    <div className="relative z-10 flex flex-col items-center justify-center text-center px-8 py-12">
                        {/* Ordinal badge */}
                        <div style={{
                            fontFamily: 'Georgia, "Times New Roman", serif',
                            color: '#D4AF37',
                            fontSize: '13px',
                            letterSpacing: '0.3em',
                            textTransform: 'uppercase',
                            marginBottom: '10px',
                            fontWeight: 400,
                        }}>
                            The
                        </div>

                        {/* Large ordinal number */}
                        <div style={{
                            fontFamily: 'Georgia, "Times New Roman", serif',
                            color: '#D4AF37',
                            fontSize: '72px',
                            lineHeight: 1,
                            fontWeight: 700,
                            letterSpacing: '-0.02em',
                            marginBottom: '0px',
                        }}>
                            82<span style={{ fontSize: '32px', verticalAlign: 'super', fontWeight: 400 }}>nd</span>
                        </div>

                        {/* Thin gold divider */}
                        <div style={{
                            width: '48px', height: '1px',
                            background: 'rgba(212,175,55,0.6)',
                            margin: '12px 0'
                        }} />

                        {/* District label */}
                        <div style={{
                            fontFamily: 'Georgia, "Times New Roman", serif',
                            color: 'rgba(255,255,255,0.75)',
                            fontSize: '11px',
                            letterSpacing: '0.25em',
                            textTransform: 'uppercase',
                            marginBottom: '8px',
                        }}>
                            11th Episcopal District
                        </div>

                        {/* Convention name — stacked, large serif */}
                        <div style={{
                            fontFamily: 'Georgia, "Times New Roman", serif',
                            color: '#ffffff',
                            fontSize: '22px',
                            lineHeight: 1.25,
                            fontWeight: 700,
                            letterSpacing: '0.01em',
                            marginBottom: '6px',
                        }}>
                            Lay
                        </div>
                        <div style={{
                            fontFamily: 'Georgia, "Times New Roman", serif',
                            color: '#ffffff',
                            fontSize: '22px',
                            lineHeight: 1.25,
                            fontWeight: 700,
                            letterSpacing: '0.01em',
                            marginBottom: '16px',
                        }}>
                            Convention
                        </div>

                        {/* Year pill */}
                        <div style={{
                            background: '#D4AF37',
                            color: '#1B365D',
                            fontSize: '11px',
                            fontWeight: 700,
                            letterSpacing: '0.3em',
                            textTransform: 'uppercase',
                            padding: '5px 18px',
                            borderRadius: '999px',
                        }}>
                            June 2026
                        </div>
                    </div>

                    {/* Decorative bottom rule */}
                    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center pb-8 px-10">
                        <div style={{ flex: 1, height: '1px', background: 'rgba(212,175,55,0.35)' }} />
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#D4AF37', margin: '0 10px', flexShrink: 0 }} />
                        <div style={{ flex: 1, height: '1px', background: 'rgba(212,175,55,0.35)' }} />
                    </div>
                </div>

                {/* Right Side: Details & Actions */}
                <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
                    <h2
                        className="text-2xl font-bold text-[#1B365D] mb-2"
                        style={{ fontFamily: 'Lora, serif' }}
                    >
                        Join Us in Tallahassee
                    </h2>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        Join us for our <em>Alive — Rooted in Faith. Shaped by Culture. Activated for Service</em> Convention. Registration is now officially open!
                    </p>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3 text-sm text-gray-700">
                            <Calendar size={18} className="text-[#D4AF37] shrink-0" />
                            <span>June 9–12, 2026</span>
                        </div>
                        <div className="flex items-start gap-3 text-sm text-gray-700">
                            <MapPin size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                            <span>DoubleTree by Hilton Hotel Tallahassee — 101 S Adams St, Tallahassee, FL 32301</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-700">
                            <Banknote size={18} className="text-[#D4AF37] shrink-0" />
                            <span>$125 Registration Fee</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <Link to="/Registration">
                            <Button
                                className="w-full bg-[#1B365D] hover:bg-[#D4AF37] hover:text-[#1B365D] py-6 text-lg rounded-xl transition-all shadow-lg"
                                onClick={() => setIsOpen(false)}
                            >
                                Register Online Today
                            </Button>
                        </Link>
                        <Link to="/AllEvents">
                            <Button
                                variant="ghost"
                                className="w-full text-gray-500 hover:text-[#1B365D]"
                                onClick={() => setIsOpen(false)}
                            >
                                View Full Event List
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}