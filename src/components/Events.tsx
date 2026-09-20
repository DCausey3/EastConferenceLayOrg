'use client';
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Clock, MapPin,  ExternalLink, } from "lucide-react";
import Link from "next/link";

export function Events() {
    // Flyer currently open in the lightbox (null = closed)
    const [flyer, setFlyer] = useState<{ src: string; title: string } | null>(null);

    // 1. New Event Structure reflecting actual Conference layers
    const events = [
        {
            title: "11th Episcopal District Lay Executive Board",
            date: "January 9-10, 2026",
            startDate: "2026-01-09",
            month: "January",
            time: "TBD",
            location: "Tallahassee, Florida",
            category: "Lay",
            host: "Episcopal District",
            description: "Executive leadership planning session for the 11th Episcopal District Lay Organization.",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "Mount Zion AME Church Lay Annual Day",
            date: "August 23, 2026",
            startDate: "2026-08-23",
            month: "August",
            time: "3:00 PM",
            location: "Mt Zion AME Church, 2229 Lake Street, Lawtey, FL 32058",
            category: "District", // or a "Local Church" category if you want to distinguish it
            host: "Mount Zion AME Church",
            description: " 'Laity walking humbly with our God — Micah 6:8,' featuring guest speaker Bro. Nicholas Causey, East Conference Lay President, with Rev. Dr. Jacqueline L. Dupree presiding.",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "Investiture Celebration — Bishop Marvin Clyde Zanders, II",
            date: "June 23, 2026",
            startDate: "2026-06-23",
            month: "June",
            time: "7:00 PM",
            location: "Rosen Shingle Creek, 9939 Universal Blvd, Orlando, FL",
            category: "Connectional",
            host: "AME Church",
            description: "The 11th Episcopal District presents the Investiture Celebration honoring Bishop Marvin Clyde Zanders, II as President of the Council of Bishops of the AME Church.",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "East Conference Convention",
            date: "March 13-14, 2026",
            startDate: "2026-03-13",
            month: "March",
            time: "TBD",
            location: "New Mt. Moriah AME Church 880 Melson Ave Jacksonville, FL 32254 ",
            category: "Conference",
            host: "East Conference",
            description: "An action-packed convention filled with powerful worship, impactful training, and an exclusive fireside chat with presiding elders.",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "11th Episcopal District Lay Retreat",
            date: "February 27-28, 2026",
            startDate: "2026-02-27",
            month: "February",
            time: "Virtual",
            location: "Zoom",
            category: "Lay",
            host: "Episcopal District",
            description: "District-wide virtual retreat focused on spiritual renewal and leadership development.",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "11th Episcopal District Mid-Year Convocation",
            date: "March 2026 (TBD)",
            startDate: "2026-03-01",
            month: "March",
            time: "TBD",
            location: "Venue TBD",
            category: "Episcopal",
            host: "Episcopal District",
            description: "Mid-year gathering for planning, alignment, and ministry updates across the district.",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "11th Episcopal District WIM Retreat",
            date: "April 2026 (TBD)",
            startDate: "2026-04-01",
            month: "April",
            time: "TBD",
            location: "Venue TBD",
            category: "WIM",
            host: "Episcopal District",
            description: "Women in Ministry retreat for empowerment, fellowship, and leadership development.",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "11th Episcopal District Lay Convention",
            date: "June 9-12, 2026",
            startDate: "2026-06-09",
            month: "June",
            time: "TBD",
            location: "DoubleTree Hilton, Tallahassee, FL",
            category: "Lay",
            host: "Episcopal District",
            description: "Annual Lay Convention featuring legislation, elections, workshops, and district training.",
            isRegistrationOpen: false,
            registrationStatus: "close",
            featured: false
        },
        {
            title: "AME Bishops’ Council & General Board Meeting",
            date: "June 22-24, 2026",
            startDate: "2026-06-22",
            month: "June",
            time: "TBD",
            location: "Rosen Shingle Creek, 9939 Universal Blvd, Orlando, FL",
            category: "Connectional",
            host: "AME Church",
            description: "Connectional leadership gathering including the Bishops’ Council and General Board.",
            isRegistrationOpen: false,
            registrationStatus: "none",  // no button needed
            featured: false
        },
        {
            title: "Connectional Christian Education Meeting",
            date: "June 24-27, 2026",
            startDate: "2026-06-24",
            month: "June",
            time: "TBD",
            location: "Orlando, Florida",
            category: "Christian Education",
            host: "Connectional",
            description: "Connectional training and development meeting for Christian Education leaders.",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "11th Episcopal District Debutante and Masters Ceremony",
            date: "July 12, 2026",
            startDate: "2026-07-12",
            month: "July",
            time: "TBD",
            location: "TBD",
            category: "District",
            host: "Episcopal District",
            description: "Annual ceremony recognizing young leaders and scholarship participants.",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "11th Episcopal District Christian Education & Youth Leadership Congress",
            date: "July 13-16, 2026",
            startDate: "2026-07-13",
            month: "July",
            time: "TBD",
            location: "TBD",
            category: "Christian Education",
            host: "Episcopal District",
            description: "Leadership congress focused on youth development and Christian education training.",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "Union Community AME Lay Day 2026",
            date: "August 29-30, 2026",
            startDate: "2026-08-29",
            month: "August",
            time: "Sat 10:00 AM / Sun 10:30 AM",
            location: "Union Community AME Church, 1155 West Beaver Street, Jacksonville, FL 32204",
            category: "District",
            host: "Union Community AME Church",
            description: "'Knowing Our Story, Owning Our Mission' — John 8:31-32, featuring guest speaker Bro. Dante Buckson, 11th District Lay Young Adult Representative, with Rev. Stephanie Wormack McGhee, Pastor.",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "ALACHUA-CENTRAL DISTRICT LAY ORGANIZATION VIRTUAL CONVENTION",
            date: "September 26, 2026",
            startDate: "2026-09-26",
            month: "September",
            time: "10:00am",
            location: "Virtual",
            category: "District",
            host: "Alachua-Central District",
            description: "Theme: \"Renewing the Mind, Body, and Soul\" (Romans 12:2).",
            flyer: "/ACLO/acd-virtual-convention.png",
            isRegistrationOpen: true,
            registrationStatus: "open",
            registrationLink: "https://alachuacentraldistrictlayorgan.regfox.com/alachua-central-district-3rd-convention-virtual",
            featured: true
        },
        {
            title: "Flipper Chapel AME Lay Awareness Sunday",
            date: "October 11, 2026",
            startDate: "2026-10-11",
            month: "October",
            time: "11:00 AM",
            location: "Flipper Chapel AME Church, 708 Osceola Street, Tallahassee, FL 32310",
            category: "District",
            host: "Flipper Chapel AME Church",
            description: "'The God of More Than Enough' — John 3:16-21, featuring presenter Bro. Nicholas Causey, East Conference Lay President, with Rev. Willie L. Merrick, Pastor.",
            flyer: "/flyers/lay-awareness-flipper.jpg",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "East Conference Annual Lay Witness Worship Service",
            date: "October 29, 2026",
            startDate: "2026-10-29",
            month: "October",
            time: "7:00 PM",
            location: "Historic Mt. Zion AME Church, Jacksonville, FL",
            category: "Conference",
            host: "East Conference Lay Organization",
            description: "'Leadership, Commitment, and Faith.' Annual worship service of the East Conference Lay Organization, with Bishop Marvin C. Zanders II presiding and Bro. Garien Cason leading worship.",
            isRegistrationOpen: false,
            featured: true
        },
        {
            title: "11th Episcopal District Planning Convocation",
            date: "November 18-20, 2026",
            startDate: "2026-11-18",
            month: "November",
            time: "TBD",
            location: "Venue TBD",
            category: "Episcopal",
            host: "Episcopal District",
            description: "Strategic planning convocation for vision casting, ministry alignment, and district preparation.",
            isRegistrationOpen: false,
            featured: false
        }
    ];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingEvents = events
        .filter(event => new Date(`${event.startDate}T00:00:00`) >= today)
        .sort((a, b) => a.startDate.localeCompare(b.startDate))
        .slice(0, 5);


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
                    {/*<div className="flex flex-col md:flex-row items-center gap-8 bg-black rounded-2xl shadow-2xl p-8 mb-12 overflow-hidden relative">*/}
                    {/*    /!* Gold sparkle glow *!/*/}
                    {/*    <div className="absolute inset-0 bg-gradient-to-r from-black via-[#1a1200] to-black opacity-80 pointer-events-none" />*/}

                    {/*    <img*/}
                    {/*        src="/Leadership/BishopZanders.jpg"*/}
                    {/*        alt="Bishop Marvin Clyde Zanders II"*/}
                    {/*        className="relative z-10 w-44 h-44 rounded-full object-cover object-top border-4 border-[#D4AF37] shadow-xl shrink-0"*/}
                    {/*    />*/}

                    {/*    <div className="relative z-10 text-center md:text-left">*/}
                    {/*        <p className="text-[#D4AF37] text-xs uppercase tracking-[0.3em] font-bold mb-1">*/}
                    {/*            The 11th Episcopal District Presents*/}
                    {/*        </p>*/}
                    {/*        <h3 className="text-white text-2xl md:text-3xl font-bold mb-1" style={{ fontFamily: 'Lora, serif' }}>*/}
                    {/*            Investiture Celebration*/}
                    {/*        </h3>*/}
                    {/*        <p className="text-[#D4AF37] font-bold text-lg mb-1">*/}
                    {/*            Bishop Marvin Clyde Zanders, II*/}
                    {/*        </p>*/}
                    {/*        <p className="text-white/70 text-sm mb-4">*/}
                    {/*            As President of the Council of Bishops of the AME Church*/}
                    {/*        </p>*/}
                    {/*        <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm text-white/80">*/}
                    {/*            <span>📅 Tuesday, June 23, 2026 · 7:00 PM</span>*/}
                    {/*            <span>📍 Rosen Shingle Creek · Orlando, FL</span>*/}
                    {/*        </div>*/}
                    {/*        <p className="text-[#D4AF37] italic text-sm mt-4 font-semibold">*/}
                    {/*            "Focused on the Future, Guided by the Past"*/}
                    {/*        </p>*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                    {/* Centered Button */}
                    <Link href="/allevents">
                        <Button variant="outline" className="border-[#1B365D] text-[#1B365D] hover:bg-[#1B365D] hover:text-white transition-all mb-8">
                            View Full Calendar
                        </Button>
                    </Link>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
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