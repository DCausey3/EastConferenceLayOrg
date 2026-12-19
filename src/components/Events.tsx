'use client';
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Clock, MapPin,  ExternalLink, } from "lucide-react";
import Link from "next/link";
import { events as siteEvents, getUpcomingEvents } from "@/data/events";

export function Events() {
    // Flyer currently open in the lightbox (null = closed)
    const [flyer, setFlyer] = useState<{ src: string; title: string } | null>(null);

    const upcomingEvents = getUpcomingEvents(siteEvents).slice(0, 3);


    // Colors aligned with your Navy/Gold theme and organizational levels
    const categoryColors: Record<string, string> = {
        Conference: "bg-[#1B365D] text-white", // Conference Navy
        District: "bg-[#D4AF37] text-[#1B365D]", // District Gold
        Episcopal: "bg-gray-800 text-white",     // Higher Level Dark
        Lay: "bg-blue-600 text-white",
        Connectional: "bg-purple-600 text-white",
        WIM: "bg-pink-600 text-white",
        "Christian Education": "bg-emerald-600 text-white"
    };

    return (
        <section id="events" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto px-4">
                    {/* Heading */}
                    <h2 className="text-3xl lg:text-4xl font-bold text-[#1B365D] mb-4" style={{ fontFamily: 'Lora, serif' }}>
                        Connectional & Local Events
                    </h2>

                    {/* Description */}
                    <p className="text-lg text-gray-600 mb-8">
                        Stay informed about the latest gatherings across the East Conference, our three Districts, and the 11th Episcopal District.
                    </p>
                    {/* Centered Button */}
                    <Link href="/allevents">
                        <Button variant="outline" className="border-[#1B365D] text-[#1B365D] hover:bg-[#1B365D] hover:text-white transition-all mb-8">
                            View Full Calendar
                        </Button>
                    </Link>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {upcomingEvents.length === 0 && (
                        <div className="col-span-full rounded-2xl border border-dashed border-[#1B365D]/30 bg-white p-10 text-center">
                            <p className="text-lg font-semibold text-[#1B365D]">
                                The 2027 calendar is being finalized. Dates will be posted here soon.
                            </p>
                            <div className="mt-5 flex flex-wrap justify-center gap-4">
                                <Link href="/allevents" className="font-semibold text-[#1B365D] underline">
                                    Browse the event archive
                                </Link>
                                <Link href="/#contact" className="font-semibold text-[#1B365D] underline">
                                    Contact us
                                </Link>
                            </div>
                        </div>
                    )}
                    {upcomingEvents.map((event, index) => {
                        const isRegOpen = event.registrationStatus === "open";
                        const isRegSoon = event.registrationStatus === "soon";
                        const hasActions = !!event.flyer || isRegOpen || isRegSoon;

                        return (
                            <Card key={index} className={`relative flex flex-col h-full transition-all duration-300 hover:shadow-xl ${event.featured ? 'ring-2 ring-[#D4AF37] shadow-lg' : 'bg-white'}`}>
                                {event.featured && (
                                    <div className="absolute -top-3 left-4 bg-[#D4AF37] text-[#1B365D] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                                        Featured Event
                                    </div>
                                )}

                                <CardHeader className="pb-2">
                                    <div className="flex justify-between items-start gap-2">
                                        <Badge className={`${categoryColors[event.category] ?? "bg-gray-200 text-gray-800"} border-0 uppercase text-[10px]`}>
                                            {event.category}
                                        </Badge>
                                    </div>
                                    <CardTitle className="text-xl mt-3 text-[#1B365D]" style={{ fontFamily: 'Lora, serif' }}>
                                        {event.title}
                                    </CardTitle>
                                </CardHeader>

                                <CardContent className="space-y-4 flex-grow">
                                    <div className="space-y-2">
                                        <div className="flex items-center text-sm font-medium text-gray-700">
                                            <Calendar className="h-4 w-4 mr-3 text-[#D4AF37]" />
                                            {event.date}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600">
                                            <Clock className="h-4 w-4 mr-3 text-gray-400" />
                                            {event.time}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600">
                                            <MapPin className="h-4 w-4 mr-3 text-gray-400" />
                                            {event.location}
                                        </div>
                                    </div>

                                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                                        {event.description}
                                    </p>
                                </CardContent>

                                {/* Actions: flyer + registration sit in one padded row; cards with no actions get no footer */}
                                {hasActions && (
                                    <div className="px-6 pb-6 pt-2 mt-auto flex gap-3">
                                        {event.flyer && (
                                            <Button
                                                variant="outline"
                                                className="flex-1 border-[#1B365D] text-[#1B365D] hover:bg-[#1B365D] hover:text-white"
                                                onClick={() => setFlyer({ src: event.flyer!, title: event.title })}
                                            >
                                                View Flyer
                                            </Button>
                                        )}

                                        {isRegOpen && (
                                            event.registrationLink ? (
                                                <a href={event.registrationLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                                                    <Button className="w-full bg-[#1B365D] hover:bg-[#152847] text-white group">
                                                        Register
                                                        <ExternalLink className="ml-2 h-4 w-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                                                    </Button>
                                                </a>
                                            ) : (
                                                <Link href="/registration" className="flex-1">
                                                    <Button className="w-full bg-[#1B365D] hover:bg-[#152847] text-white group">
                                                        Register
                                                        <ExternalLink className="ml-2 h-4 w-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                                                    </Button>
                                                </Link>
                                            )
                                        )}

                                        {isRegSoon && (
                                            <Button variant="secondary" disabled className="flex-1 bg-gray-100 text-gray-500">
                                                Opening Soon
                                            </Button>
                                        )}
                                    </div>
                                )}
                            </Card>
                        );
                    })}
                </div>

                {/* 2. Special Call-to-Action for General Convention or Registration Module */}
                <div className="bg-[#1B365D] rounded-2xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div className="text-center lg:text-left">
                            <h3 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: 'Lora, serif' }}>
                                Need a specific District schedule?
                            </h3>
                            <p className="text-white/80 max-w-xl">
                                Access detailed itineraries, registration forms, and delegate information for Alachua-Central, South, and Suwannee-North.
                            </p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/alldistricts">
                                <Button size="lg" className="bg-[#D4AF37] hover:bg-[#B8941F] text-[#1B365D] border-0">
                                    District Toolkits
                                </Button>
                            </Link>
                        </div>
                    </div>
                    {/* Decorative Background Elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
                </div>
            </div>

            {/* Flyer Lightbox */}
            {flyer && (
                <div
                    className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
                    onClick={() => setFlyer(null)}
                >
                    <img
                        src={flyer.src}
                        alt={`${flyer.title} flyer`}
                        className="max-h-[90vh] max-w-full rounded-lg shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    />
                    <button
                        className="absolute top-4 right-4 text-white text-3xl leading-none"
                        onClick={() => setFlyer(null)}
                        aria-label="Close flyer"
                    >
                        ×
                    </button>
                </div>
            )}
        </section>
    );
}