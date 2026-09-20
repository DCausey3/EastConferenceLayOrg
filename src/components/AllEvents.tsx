'use client';
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import Link from "next/link";
import {Calendar, MapPin,Map, Info} from "lucide-react";


export function AllEvents() {
    // Flyer currently open in the lightbox (null = closed)
    const [flyer, setFlyer] = useState<{ src: string; title: string } | null>(null);

    const events = [
        {
            title: "11th Episcopal District Lay Executive Board",
            date: "January 9-10, 2026",
            month: "January",
            time: "TBD",
            location: "Tallahassee, Florida",
            category: "Lay",
            host: "Episcopal District",
            description: "Executive leadership planning session for the 11th Episcopal District Lay Organization.",
            isRegistrationOpen: false,
            isPast: false,
            featured: false
        },
        {
            title: "Union Community AME Lay Day 2026",
            date: "August 29-30, 2026",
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
            title: "East Conference Convention",
            date: "March 13-14, 2026",
            month: "March",
            time: "TBD",
            location: "New Mt. Moriah AME Church 880 Melson Ave Jacksonville, FL 32254 ",
            category: "Conference",
            host: "East Conference",
            description: "An action-packed convention filled with powerful worship, impactful training, and an exclusive fireside chat with presiding elders.",
            isRegistrationOpen: false,
            isPast: true,
            featured: false
        },
        {
            title: "11th Episcopal District Lay Retreat",
            date: "February 27-28, 2026",
            month: "February",
            time: "Virtual",
            location: "Zoom",
            category: "Lay",
            host: "Episcopal District",
            description: "District-wide virtual retreat focused on spiritual renewal and leadership development.",
            isRegistrationOpen: false,
            isPast: true,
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
            registrationStatus: "none",  // no button needed
            featured: false,
            isPast: true

        },
        {
            title: "11th Episcopal District Mid-Year Convocation",
            date: "March 2026 (TBD)",
            month: "March",
            time: "TBD",
            location: "Venue TBD",
            category: "Episcopal",
            host: "Episcopal District",
            description: "Mid-year gathering for planning, alignment, and ministry updates across the district.",
            isRegistrationOpen: false,
            isPast: true,
            featured: false
        },
        {
            title: "11th Episcopal District WIM Retreat",
            date: "April 2026 (TBD)",
            month: "April",
            time: "TBD",
            location: "Venue TBD",
            category: "WIM",
            host: "Episcopal District",
            description: "Women in Ministry retreat for empowerment, fellowship, and leadership development.",
            isRegistrationOpen: false,
            registrationStatus: "close",  // no button needed
            isPast: true,
            featured: false
        },
        {
            title: "11th Episcopal District Lay Convention",
            date: "June 8-10, 2026",
            month: "June",
            time: "TBD",
            location: "Tallahassee, Florida",
            category: "Lay",
            host: "Episcopal District",
            description: "Annual Lay Convention featuring legislation, elections, workshops, and district training.",
            isRegistrationOpen: false,
            isPast: true, // no button needed
            featured: false
        },
        {
            title: "AME Bishops’ Council & General Board Meeting",
            date: "June 22-24, 2026",
            month: "June",
            time: "TBD",
            location: "Orlando, Florida",
            category: "Connectional",
            host: "AME Church",
            description: "Connectional leadership gathering including the Bishops’ Council and General Board.",
            isRegistrationOpen: false,
            featured: false
        },
        {
            title: "Connectional Christian Education Meeting",
            date: "June 24-27, 2026",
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
            title: "Mount Zion AME Church Lay Annual Day",
            date: "August 23, 2026",
            month: "August",
            time: "3:00 PM",
            location: "Mt Zion AME Church, 2229 Lake Street, Lawtey, FL 32058",
            category: "District",
            host: "Mount Zion AME Church",
            description: "Lay Annual Day themed 'Laity walking humbly with our God — Micah 6:8,' featuring guest speaker Bro. Nicholas Causey, East Conference Lay President, with Rev. Dr. Jacqueline L. Dupree presiding.",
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
            host: "Alachua-Central District",
            category: "District",
            description: "Theme: \"Renewing the Mind, Body, and Soul\" (Romans 12:2).",
            isRegistrationOpen: true,
            flyer: "/ACLO/acd-virtual-convention.png",
            registrationStatus: "open",
            registrationLink: "https://alachuacentraldistrictlayorgan.regfox.com/alachua-central-district-3rd-convention-virtual",
            featured: false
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
            flyer: "/flyers/LayawarenesFlipper.png",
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
            featured: false
        },
        {
            title: "11th Episcopal District Planning Convocation",
            date: "November 18-20, 2026",
            month: "November",
            time: "TBD",
            location: "Venue TBD",
            category: "Episcopal",
            host: "Episcopal District",
            description: "Strategic planning convocation for vision casting, ministry alignment, and district preparation.",
            isRegistrationOpen: false,
            featured: true
        }
    ];

    // Base month order for the calendar year
    const allMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    // Only show months that actually have events, same as before
    const monthsWithEvents = allMonths.filter(m => events.some(e => e.month === m));

    // Figure out the current month by name (matches the "month" field format used above)
    const currentMonthName = new Date().toLocaleString('en-US', { month: 'long' });

    // Reorder so the current month leads, followed by the rest of the year in order,
    // then wrap around to any months earlier in the year that still have events (e.g. past months kept for reference)
    const months = monthsWithEvents.includes(currentMonthName)
        ? [
            currentMonthName,
            ...monthsWithEvents.filter(m => m !== currentMonthName && allMonths.indexOf(m) > allMonths.indexOf(currentMonthName)),
            ...monthsWithEvents.filter(m => m !== currentMonthName && allMonths.indexOf(m) < allMonths.indexOf(currentMonthName)),
        ]
        : monthsWithEvents;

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
                        2026 Connectional Calendar
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        A comprehensive guide to all East Conference, District, and Episcopal events. Plan your year of service and fellowship.
                    </p>
                </div>
                {/* Pinned Investiture Banner */}
                {/*<div className="bg-black text-white rounded-2xl p-6 mb-12 flex flex-col md:flex-row items-center gap-6 border border-[#D4AF37]/30 shadow-xl">*/}
                {/*    <div className="shrink-0 text-center">*/}
                {/*        <div className="text-[#D4AF37] text-[10px] uppercase tracking-widest mb-1">Connectional Event</div>*/}
                {/*        <div className="text-4xl font-bold text-[#D4AF37]" style={{ fontFamily: 'Georgia, serif' }}>JUN<br/>23</div>*/}
                {/*        <div className="text-white/60 text-xs">2026</div>*/}
                {/*    </div>*/}
                {/*    <div className="flex-1 text-center md:text-left">*/}
                {/*        <p className="text-[#D4AF37] text-xs uppercase tracking-widest mb-1">The 11th Episcopal District Presents</p>*/}
                {/*        <h3 className="text-xl font-bold mb-1" style={{ fontFamily: 'Lora, serif' }}>*/}
                {/*            Investiture Celebration — Bishop Marvin Clyde Zanders, II*/}
                {/*        </h3>*/}
                {/*        <p className="text-white/70 text-sm">President of the Council of Bishops · Rosen Shingle Creek, Orlando · 7:00 PM</p>*/}
                {/*        <p className="text-[#D4AF37] italic text-xs mt-2">"Focused on the Future, Guided by the Past"</p>*/}
                {/*    </div>*/}
                {/*</div>*/}
                {/* Monthly Sections */}
                {months.map((month) => {
                    const monthlyEvents = events.filter(e => e.month === month);
                    if (monthlyEvents.length === 0) return null;

                    const isCurrentMonth = month === currentMonthName;

                    return (
                        <div key={month} className="mb-16">
                            <div className="flex items-center gap-4 mb-8">
                                <h2 className={`text-2xl font-bold tracking-tight uppercase ${isCurrentMonth ? 'text-[#D4AF37]' : 'text-[#1B365D]'}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                                    {month}
                                </h2>
                                {isCurrentMonth && (
                                    <Badge className="bg-[#D4AF37] text-[#1B365D] border-0 text-[10px] uppercase tracking-widest">
                                        Current Month
                                    </Badge>
                                )}
                                <div className={`h-[1px] flex-grow ${isCurrentMonth ? 'bg-[#D4AF37]/40' : 'bg-gray-200'}`}></div>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {monthlyEvents.map((event, index) => (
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
                                            {event.registrationStatus === "open" ? (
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
                                            ) : event.registrationStatus === "soon" ? (
                                                <Button disabled className="w-full rounded-full bg-gray-100 text-gray-400">
                                                    Coming Soon
                                                </Button>
                                            ) : null}
                                        </div>
                                    </Card>
                                ))}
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