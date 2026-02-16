import React, { useState, useEffect } from 'react';
import {X, Calendar, MapPin, DollarSign, Banknote} from 'lucide-react';
import { Button } from "./components/ui/button";
import {Link} from "react-router-dom";

export function EventAnnouncementModal() {
    const [isOpen, setIsOpen] = useState(false);

    // Automatically show the modal after 1.5 seconds when the page loads
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row w-full max-w-5xl overflow-hidden bg-white rounded-xl">

                {/* Close Button */}
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 md:bg-gray-100 md:hover:bg-gray-200 rounded-full transition-colors"
                >
                    <X size={20} className="text-white md:text-gray-600" />
                </button>

                {/* Left Side: Flyer / Image Section */}
                <div className="w-full md:w-[45%] bg-[#1B365D] relative flex items-center justify-center">
                    <img
                        src="../public/Conference  Convention 2026 - Banner Template.png"
                        alt="Convention Flyer"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B365D] via-transparent to-transparent"></div>
                    <div className="absolute bottom-6 left-6">
                        <span className="bg-[#D4AF37] text-[#1B365D] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                            March 2026
                        </span>
                    </div>
                </div>

                {/* Right Side: Details & Actions */}
                <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
                    {/*<h2 className="text-3xl font-bold text-[#1B365D] mb-2" style={{ fontFamily: 'Lora, serif' }}>*/}
                    {/*    Annual East Conference Lay Convention*/}
                    {/*</h2>*/}
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        Join us for our Action-Packed Convention. Registration is now officially open!
                    </p>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3 text-sm text-gray-700">
                            <Calendar size={18} className="text-[#D4AF37]" />
                            <span>March 13-14, 2026</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-700">
                            <MapPin size={18} className="text-[#D4AF37]" />
                            <span>New Mt. Moriah AME Church 880 Melson Ave Jacksonville, FL 32254 (Hosted by East Conference)</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-700">
                            <Banknote size={18} className="text-[#D4AF37]" />
                            <span>$50</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <Link to="/Registration">


                        <Button
                            className="w-full bg-[#1B365D] hover:bg-[#D4AF37] hover:text-[#1B365D] py-6 text-lg rounded-xl transition-all shadow-lg"
                            onClick={() => {
                                setIsOpen(false);
                            }}
                        >
                            Register Online Today
                        </Button>
                        </Link>
                        <Link to="/AllEvents">
                        <Button
                            variant="ghost"
                            className="w-full text-gray-500 hover:text-[#1B365D]"
                            onClick={() => {
                                setIsOpen(false);
                            }}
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