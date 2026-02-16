import React from 'react';
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { CheckCircle2, ArrowRight,  ClipboardCheck } from "lucide-react";
import {Badge} from "./ui/badge";

export function Registrations() {
    // This makes it easy to swap links for different events
    const regfoxLink = "https://eastconferencelayorganizationi.regfox.com/east-conference-lay-organization-2nd-annual-convention";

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
                            Secure your place at our upcoming East Conference Lay events. Complete your registration and payment securely online.
                        </p>
                    </div>

                    <Card className="overflow-hidden border-none shadow-2xl rounded-3xl">
                        <div className="flex flex-col lg:flex-row">

                            {/* Left Side: Information & Brand */}
                            <div className="lg:w-1/2 bg-[#1B365D] p-8 md:p-12 text-white flex flex-col justify-between">
                                <div>
                                    <Badge className="bg-[#D4AF37] text-[#1B365D] mb-6 border-none font-bold uppercase tracking-widest">
                                        Now Open
                                    </Badge>
                                    <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Lora, serif' }}>
                                        2026 Annual Lay Convention
                                    </h2>

                                    <ul className="space-y-4 mb-8">
                                        {[
                                            "Early Bird Registration available until Feb 15th",
                                            "Secure online payment via Regfox",
                                            "Digital confirmation sent immediately",
                                            "Includes all workshops and plenary sessions"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-white/80">
                                                <CheckCircle2 className="text-[#D4AF37] h-6 w-6 shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                                    <p className="text-sm italic text-white/70">
                                        "Equipping for Excellence, Serving in Faith"
                                    </p>
                                </div>
                            </div>

                            {/* Right Side: Action Area */}
                            <div className="lg:w-1/2 p-8 md:p-12 bg-gray-50 flex flex-col justify-center">
                                <div className="text-center lg:text-left mb-8">
                                    <h3 className="text-2xl font-bold text-[#1B365D] mb-2">Ready to Join Us?</h3>
                                    <p className="text-gray-600">You will be redirected to our secure registration partner, Regfox, to complete your details and payment.</p>
                                </div>

                                <div className="space-y-4">
                                    <Button
                                        asChild
                                        size="lg"
                                        className="w-full bg-[#1B365D] hover:bg-[#D4AF37] hover:text-[#1B365D] py-8 text-xl font-bold transition-all shadow-lg rounded-2xl"
                                    >
                                        <a href={regfoxLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                                            Register via Regfox <ArrowRight size={20} />
                                        </a>

                                    </Button>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col items-center text-center">
                                            <ClipboardCheck className="text-[#D4AF37] mb-2" />
                                            <span className="text-xs font-bold text-gray-500 uppercase">Step 1</span>
                                            <span className="text-sm font-semibold text-[#1B365D]">Enter Info</span>
                                        </div>
                                        <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col items-center text-center">
                                            {/*<creditCard className="text-[#D4AF37] mb-2" />*/}
                                            <span className="text-xs font-bold text-gray-500 uppercase">Step 2</span>
                                            <span className="text-sm font-semibold text-[#1B365D]">Pay Securely</span>
                                        </div>
                                    </div>
                                </div>

                                <p className="mt-8 text-xs text-center text-gray-400">
                                    Having trouble? Please contact the conference treasurer for manual registration options.
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    );
}