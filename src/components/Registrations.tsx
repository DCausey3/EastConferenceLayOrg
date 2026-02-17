import React from 'react';
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { CheckCircle2, ArrowRight,  ClipboardCheck, CreditCard  } from "lucide-react";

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
                        <div className="flex flex-col md:flex-row">

                            {/* LEFT SIDE — ALL INFORMATION */}
                            <div className="lg:w-1/2 bg-[#1B365D] p-8 md:p-12 text-white flex flex-col justify-between">

                                <div>
                                    <Badge className="bg-[#D4AF37] text-[#1B365D] mb-6 border-none font-bold uppercase tracking-widest">
                                        Now Open
                                    </Badge>

                                    <h2
                                        className="text-3xl font-bold mb-6"
                                        style={{ fontFamily: 'Lora, serif' }}
                                    >
                                        2026 Annual Lay Convention
                                    </h2>

                                    <ul className="space-y-4 mb-8">
                                        {[
                                            "Theme: Collaboration in Action: Connecting the Dots",
                                            "Registration Fee: $50",
                                            "Location: New Mt. Moriah AME Church, Jacksonville",
                                            "Includes Opening Worship & Fireside Chat",
                                            "Election of Officers & Powerful Workshops"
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

                            {/* RIGHT SIDE — IMAGE ONLY */}
                            <div className="lg:w-1/2 bg-gray-50 flex items-center justify-center p-6 md:p-12">
                                <img
                                    src="/layorganizationflyer.png"
                                    alt="2026 Annual Lay Convention Flyer"
                                    className="w-full lg:max-w-md rounded-2xl shadow-2xl"
                                />
                            </div>


                        </div>
                    </Card>

                </div>
            </div>
        </section>
    );
}