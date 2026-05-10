'use client';
import React from 'react';
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { CheckCircle2, ArrowRight, ClipboardCheck, CreditCard, Hotel, MapPin, Calendar, ExternalLink, BedDouble, Phone } from "lucide-react";
import { Badge } from "./ui/badge";

export function Registrations() {
    const regfoxLink = "https://eedlo.regfox.com/2026-eedlo-82nd-annual-convention";
    const hotelLink = "https://www.hilton.com/en/book/reservation/deeplink/?ctyhocn=THLAPDT&groupCode=CDT91F&arrivaldate=2026-06-08&departuredate=2026-06-12&cid=OM,WW,HILTONLINK,EN,DirectLink&fromId=HILTONLINKDIRECT";

    return (
        <section className="py-20 bg-white min-h-[80vh] flex items-center">
            <div className="container mx-auto px-4">
                <div className="max-w-5xl mx-auto">

                    {/* Header Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-[#1B365D] mb-4" style={{ fontFamily: 'Lora, serif' }}>
                            Event Registration
                        </h1>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Secure your place at the upcoming 82nd 11th Episcopal District Lay Convention. Complete your registration and payment securely online.
                        </p>
                    </div>

                    <Card className="overflow-hidden border-none shadow-2xl rounded-3xl">
                        <div className="flex flex-col md:flex-row">

                            {/* LEFT SIDE — REGISTRATION INFORMATION */}
                            <div className="lg:w-1/2 bg-[#1B365D] p-8 md:p-12 text-white flex flex-col justify-between">

                                <div>
                                    <Badge className="bg-[#D4AF37] text-[#1B365D] mb-6 border-none font-bold uppercase tracking-widest">
                                        Now Open
                                    </Badge>

                                    <h2
                                        className="text-3xl font-bold mb-6"
                                        style={{ fontFamily: 'Lora, serif' }}
                                    >
                                        82nd 11th Episcopal District Lay Convention
                                    </h2>

                                    <ul className="space-y-4 mb-8">
                                        {[
                                            "Theme: Alive Rooted in Faith. Shaped by Culture. Activated for Service.",
                                            "Registration Fee: $125",
                                            "Location: DoubleTree Hilton, Tallahassee, FL",
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-white/80">
                                                <CheckCircle2 className="text-[#D4AF37] h-6 w-6 shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mb-8">
                                        <h3 className="text-xl font-bold mb-2">Ready to Join Us?</h3>
                                        <p className="text-white/70 mb-6">
                                            You will be redirected to our secure registration partner,
                                            Regfox, to complete your details and payment.
                                        </p>

                                        <Button
                                            asChild
                                            size="lg"
                                            className="w-full bg-white text-[#1B365D] hover:bg-[#D4AF37] hover:text-[#1B365D] py-6 text-lg font-bold transition-all shadow-lg rounded-2xl"
                                        >
                                            <a
                                                href={regfoxLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-center gap-2"
                                            >
                                                Register via Regfox <ArrowRight size={20} />
                                            </a>
                                        </Button>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-white/10 p-4 rounded-xl border border-white/20 flex flex-col items-center text-center">
                                            <ClipboardCheck className="text-[#D4AF37] mb-2" />
                                            <span className="text-xs font-bold uppercase">Step 1</span>
                                            <span className="text-sm">Enter Info</span>
                                        </div>

                                        <div className="bg-white/10 p-4 rounded-xl border border-white/20 flex flex-col items-center text-center">
                                            <CreditCard className="text-[#D4AF37] mb-2" />
                                            <span className="text-xs font-bold uppercase">Step 2</span>
                                            <span className="text-sm">Pay Securely</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-10 p-6 bg-white/5 rounded-2xl border border-white/10">
                                    <p className="text-sm italic text-white/70">
                                        "Equipping for Excellence, Serving in Faith"
                                    </p>
                                </div>
                            </div>

                            {/* RIGHT SIDE — HOTEL INFORMATION */}
                            <div className="lg:w-1/2 bg-gray-50 flex flex-col justify-between p-8 md:p-12">

                                <div>
                                    <Badge className="bg-[#1B365D] text-white mb-6 border-none font-bold uppercase tracking-widest">
                                        Official Hotel
                                    </Badge>

                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="bg-[#1B365D] p-3 rounded-xl">
                                            <Hotel className="text-[#D4AF37] h-6 w-6" />
                                        </div>
                                        <h2 className="text-2xl font-bold text-[#1B365D]" style={{ fontFamily: 'Lora, serif' }}>
                                            Hotel Accommodations
                                        </h2>
                                    </div>

                                    <p className="text-gray-600 mb-8">
                                        We have secured a discounted group rate at our host hotel. Book early — rooms are limited and available on a first-come, first-served basis.
                                    </p>

                                    {/* Hotel Details Card */}
                                    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-6 space-y-4">
                                        <h3 className="text-lg font-bold text-[#1B365D]" style={{ fontFamily: 'Lora, serif' }}>
                                            DoubleTree by Hilton — Tallahassee
                                        </h3>

                                        <div className="space-y-3">
                                            <div className="flex items-start gap-3 text-gray-700">
                                                <MapPin className="text-[#D4AF37] h-5 w-5 shrink-0 mt-0.5" />
                                                <span className="text-sm">Tallahassee, Florida</span>
                                            </div>

                                            <div className="flex items-start gap-3 text-gray-700">
                                                <Calendar className="text-[#D4AF37] h-5 w-5 shrink-0 mt-0.5" />
                                                <div className="text-sm">
                                                    <p className="font-semibold">Group Block Dates</p>
                                                    <p className="text-gray-500">Check-in: June 8, 2026</p>
                                                    <p className="text-gray-500">Check-out: June 12, 2026</p>
                                                </div>
                                            </div>

                                            <div className="flex items-start gap-3 text-gray-700">
                                                <BedDouble className="text-[#D4AF37] h-5 w-5 shrink-0 mt-0.5" />
                                                <div className="text-sm">
                                                    <p className="font-semibold">Group Code</p>
                                                    <p className="text-gray-500 font-mono tracking-widest">CDT91F</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Callout tip */}
                                    <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl p-4 mb-8">
                                        <p className="text-sm text-[#1B365D] font-medium">
                                            💡 <strong>Tip:</strong> Use the link below to automatically apply the group rate and dates — no need to enter the code manually.
                                        </p>
                                    </div>
                                </div>

                                {/* CTA Button */}
                                <Button
                                    asChild
                                    size="lg"
                                    className="w-full bg-[#1B365D] text-white hover:bg-[#D4AF37] hover:text-[#1B365D] py-6 text-lg font-bold transition-all shadow-lg rounded-2xl"
                                >
                                    <a
                                        href={hotelLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2"
                                    >
                                        Book Your Hotel Room <ExternalLink size={20} />
                                    </a>
                                </Button>

                                <p className="text-xs text-gray-400 text-center mt-4">
                                    You will be redirected to Hilton's secure booking portal with your group rate pre-applied.
                                </p>
                            </div>
                            {/* END RIGHT SIDE */}

                            {/* IMAGE SECTION — commented out for now
                            <div className="lg:w-1/2 bg-gray-50 flex items-center justify-center p-6 md:p-12">
                                <img
                                    src="/layorganizationflyer.png"
                                    alt="2026 Annual Lay Convention Flyer"
                                    className="w-full lg:max-w-md rounded-2xl shadow-2xl"
                                />
                            </div>
                            */}

                        </div>
                    </Card>

                </div>
            </div>
        </section>
    );
}