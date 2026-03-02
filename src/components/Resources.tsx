import { Card, CardContent } from "./ui/card";
import { ExternalLink, Calendar, FileText, Vote, ShieldCheck, MapPin } from "lucide-react";

export function Resources() {
    const importantLinks = [
        {
            title: "Official AME Church Website",
            description: "Global history, beliefs, and ministries of the AME Church.",
            url: "https://www.ame-church.com/",
            icon: <FileText className="w-5 h-5" />,
        },
        {
            title: "11th Episcopal District",
            description: "Updates and leadership for the AME Church in Florida and the Bahamas.",
            url: "https://www.11thamec.org/",
            icon: <ExternalLink className="w-5 h-5" />,
        },
        {
            title: "Register to Vote (Florida)",
            description: "Official Florida portal to register or update your voter information.",
            url: "https://registertovoteflorida.gov/",
            icon: <Vote className="w-5 h-5" />,
        },
        {
            title: "Lay Manual & Constitution",
            description: "Access the official governing documents of the Lay Organization.",
            url: "/constitution", // Or external link
            icon: <ShieldCheck className="w-5 h-5" />,
        },
    ];

    const upcomingDates = [
        { event: "Primary Election Voter Registration Deadline", date: "July 20, 2026" },
        { event: "Florida Primary Election", date: "August 18, 2026" },
        { event: "General Election Voter Registration Deadline", date: "October 5, 2026" },
        { event: "General Election Day", date: "November 3, 2026" },
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* Page Header - Matching your District Headers */}
            <div className="bg-[#004a99] text-white py-12 text-center mb-10">
                <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wide">Resources & Information</h1>
                <p className="mt-2 opacity-90 max-w-2xl mx-auto px-4">
                    Providing the East Conference with the tools and information needed for active Lay Ministry and Civic Engagement.
                </p>
            </div>

            <div className="max-w-6xl mx-auto px-6 pb-20 space-y-16">

                {/* Important Links Grid */}
                <section>
                    <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
                        <ExternalLink className="text-[#1B365D] w-6 h-6" />
                        <h2 className="text-2xl font-bold text-gray-900">Connectional Resources</h2>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                        {importantLinks.map((link, index) => (
                            <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="group">
                                <Card className="h-full border-l-4 border-l-[#004a99] group-hover:shadow-lg transition-all duration-300">
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 bg-gray-50 text-[#1B365D] rounded-full group-hover:bg-[#1B365D] group-hover:text-white transition-colors">
                                                {link.icon}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg text-[#1B365D] group-hover:underline">
                                                    {link.title}
                                                </h3>
                                                <p className="text-gray-600 text-sm mt-1 leading-relaxed">{link.description}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </a>
                        ))}
                    </div>
                </section>

                {/* 2026 Election Dates - Styled like a Formal Notice */}
                <section className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                    <div className="flex items-center gap-3 mb-6">
                        <Calendar className="text-[#1B365D] w-6 h-6" />
                        <h2 className="text-2xl font-bold text-gray-900">2026 Civic Engagement Calendar</h2>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        {upcomingDates.map((item, index) => (
                            <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
                                <span className="font-semibold text-[#1B365D] text-sm md:text-base">{item.event}</span>
                                <span className="text-sm font-bold bg-[#004a99] text-white px-3 py-1 rounded">
                                    {item.date}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500 italic">
                        <MapPin className="w-4 h-4" />
                        Check your local Supervisor of Elections for polling locations.
                    </div>
                </section>

            </div>
        </div>
    );
}