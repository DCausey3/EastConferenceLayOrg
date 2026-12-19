'use client';
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import Link from "next/link";
import {Calendar, MapPin,Map, Info} from "lucide-react";
import { events } from "@/data/events";

export function AllEvents() {
    // Flyer currently open in the lightbox (null = closed)
    const [flyer, setFlyer] = useState<{ src: string; title: string } | null>(null);

    const allMonths = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    // Only show months that actually have events, same as before
    const monthsWithEvents = allMonths.filter(m => events.some(e => e.month === m));

    const months = monthsWithEvents;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const categoryStyles: Record<string, string> = {
        Conference: "bg-[#1B365D] text-white",
        District: "bg-[#D4AF37] text-[#1B365D]",
        Episcopal: "bg-gray-800 text-white",
        Lay: "bg-blue-600 text-white",
        Connectional: "bg-purple-600 text-white",
        AME: "bg-indigo-600 text-white",
        WIM: "bg-pink-600 text-white",
        "Christian Education": "bg-emerald-600 text-white"
    };

    return (
        <section id="Allevents" className="py-20 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-[#1B365D] mb-6" style={{ fontFamily: 'Lora, serif' }}>
                        Events Calendar &amp; Archive
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Browse past East Conference, District, and Episcopal events. New dates will be posted as the calendar is finalized.
                    </p>
                </div>
                {/* Monthly Sections */}
                {months.map((month) => {
                    const monthlyEvents = events
                        .filter(e => e.month === month)
                        .sort((a, b) => a.startDate.localeCompare(b.startDate));
                    if (monthlyEvents.length === 0) return null;

                    return (
                        <div key={month} className="mb-16">
                            <div className="flex items-center gap-4 mb-8">
                                <h2 className="text-2xl font-bold tracking-tight uppercase text-[#1B365D]" style={{ fontFamily: 'Inter, sans-serif' }}>
                                    {month}
                                </h2>
                                <div className="h-[1px] flex-grow bg-gray-200"></div>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {monthlyEvents.map((event, index) => {
                                    const eventIsPast = new Date(`${event.startDate}T00:00:00`) < today;
                                    const canRegister = event.registrationStatus === "open" && !eventIsPast;

                                    return (
                                    <Card key={index} className={`relative flex flex-col h-full border-t-4 border-t-[#D4AF37] transition-all hover:shadow-2xl ${event.featured ? 'ring-2 ring-[#D4AF37]' : ''}`}>
                                        <CardHeader>
                                            <div className="flex justify-between items-start mb-2">
                                                <Badge className={`${categoryStyles[event.category] ?? "bg-gray-200 text-gray-800"} border-0 text-[10px]`}>
                                                    {event.category}
                                                </Badge>
                                                <div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase">
                                                    <Map size={12} className="text-[#D4AF37]" />
                                                    {event.host.split(' ')[0]}
                                                </div>
                                            </div>
                                            <CardTitle className="text-xl text-[#1B365D]" style={{ fontFamily: 'Lora, serif' }}>
                                                {event.title}
                                            </CardTitle>
                                        </CardHeader>

                                        <CardContent className="space-y-4 flex-grow">
                                            <div className="space-y-2 text-sm">
                                                <div className="flex items-center font-semibold text-gray-800">
                                                    <Calendar className="h-4 w-4 mr-3 text-[#D4AF37]" />
                                                    {event.date}
                                                </div>
                                                <div className="flex items-center text-gray-600">
                                                    <MapPin className="h-4 w-4 mr-3 text-gray-400" />
                                                    {event.location}
                                                </div>
                                            </div>
                                            <p className="text-gray-600 text-sm leading-relaxed">
                                                {event.description}
                                            </p>
                                        </CardContent>
                                        {/* AllEvents.jsx button block */}
                                        <div className="p-6 pt-0 mt-auto">
                                            {event.flyer && (
                                                <Button
                                                    variant="outline"
                                                    className="w-full rounded-full mb-3 border-[#1B365D] text-[#1B365D] hover:bg-[#1B365D] hover:text-white"
                                                    onClick={() => setFlyer({ src: event.flyer!, title: event.title })}
                                                >
                                                    View Flyer
                                                </Button>
                                            )}
                                            {canRegister ? (
                                                event.registrationLink ? (
                                                    <a href={event.registrationLink} target="_blank" rel="noopener noreferrer">
                                                        <Button className="w-full rounded-full bg-[#1B365D] hover:bg-[#D4AF37] hover:text-[#1B365D]">
                                                            Register Now
                                                        </Button>
                                                    </a>
                                                ) : (
                                                    <Link href="/registration">
                                                        <Button className="w-full rounded-full bg-[#1B365D] hover:bg-[#D4AF37] hover:text-[#1B365D]">
                                                            Register Now
                                                        </Button>
                                                    </Link>
                                                )
                                            ) : !eventIsPast && event.registrationStatus === "soon" ? (
                                                <Button disabled className="w-full rounded-full bg-gray-100 text-gray-400">
                                                    Coming Soon
                                                </Button>
                                            ) : null}
                                        </div>
                                    </Card>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}

                {/* Footer Call to Action */}
                <div className="mt-20 p-8 bg-white border border-gray-200 rounded-3xl text-center shadow-sm">
                    <Info className="mx-auto h-8 w-8 text-[#D4AF37] mb-4" />
                    <h3 className="text-xl font-bold text-[#1B365D] mb-2">Missing an Event?</h3>
                    <p className="text-gray-600 mb-6">If your local church or district has an event that needs to be added to the conference calendar, please contact the PR committee.</p>
                    <Link href="/#contact" >
                        <Button variant="outline" className="border-[#1B365D] text-[#1B365D] hover:bg-[#1B365D] hover:text-white">
                            Submit Event Details
                        </Button>
                    </Link>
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