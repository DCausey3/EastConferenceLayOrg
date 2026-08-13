'use client';
import React, { useState, useEffect } from 'react';
import { X, Calendar, MapPin, User } from 'lucide-react';
import { Button } from "./ui/button";
import Link from "next/link";
import Image from "next/image";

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
            <div className="flex flex-col md:flex-row w-full max-w-5xl overflow-hidden bg-white rounded-xl shadow-2xl max-h-[90vh]">

                {/* Close Button */}
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 md:bg-gray-100 md:hover:bg-gray-200 rounded-full transition-colors"
                >
                    <X size={20} className="text-white md:text-gray-600" />
                </button>

                {/* Left Side — Flyer Image + Key Details */}
                <div className="w-full md:w-[45%] flex flex-col bg-[#0f1f38] overflow-y-auto">
                    {/* Flyer image */}
                    <div className="relative w-full">
                        <Image
                            src="/flyers/mount-zion-annual-day.png"
                            alt="Mount Zion AME Church Lay Annual Day flyer"
                            width={900}
                            height={900}
                            className="w-full h-auto object-cover"
                            priority
                        />
                    </div>

                    {/* Key details strip below the flyer */}
                    <div className="p-6 space-y-3 border-t border-white/10">
                        <div className="flex items-center gap-3 text-sm text-white/90">
                            <Calendar size={18} className="text-[#D4AF37] shrink-0" />
                            <span>August 23, 2026 &middot; 3:00 PM</span>
                        </div>
                        <div className="flex items-start gap-3 text-sm text-white/90">
                            <MapPin size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                            <span>Mt Zion AME Church — 2229 Lake Street, Lawtey, FL 32058</span>
                        </div>
                        <div className="flex items-start gap-3 text-sm text-white/90">
                            <User size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                            <span>Speaker: Bro. Nicholas Causey, East Conference Lay President</span>
                        </div>
                    </div>
                </div>

                {/* Right Side: Details & Actions */}
                <div className="w-full md:w-[55%] p-8 flex flex-col justify-center">
                    <h2
                        className="text-2xl font-bold text-[#1B365D] mb-2"
                        style={{ fontFamily: 'Lora, serif' }}
                    >
                        Mount Zion AME Church — Lay Annual Day
                    </h2>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        Mount Zion AME Church welcomes <strong>Bro. Nicholas Causey, East Conference Lay President</strong>,
                        as the featured speaker for their Lay Annual Day celebration. Themed
                        <em> &ldquo;Laity walking humbly with our God — Micah 6:8,&rdquo;</em> the service will be presided
                        over by Rev. Dr. Jacqueline L. Dupree.
                    </p>

                    <div className="flex flex-col gap-3">
                        <Link href="/allevents">
                            <Button
                                className="w-full bg-[#1B365D] hover:bg-[#D4AF37] hover:text-[#1B365D] py-6 text-lg rounded-xl transition-all shadow-lg"
                                onClick={() => setIsOpen(false)}
                            >
                                View Full Event List
                            </Button>
                        </Link>
                        <Button
                            variant="ghost"
                            className="w-full text-gray-500 hover:text-[#1B365D]"
                            onClick={() => setIsOpen(false)}
                        >
                            Close
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}