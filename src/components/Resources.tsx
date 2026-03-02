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
            title: "Lay Manual & Constitution",
            description: "Access official governing documents of the Lay Organization.",
            url: "/constitution",
            icon: <ShieldCheck className="w-5 h-5" />,
        },

        {
            title: "11th Episcopal District Lay Organization",
            description: "11th Episcopal District Lay.",
            url: "http://www.eedlo.org//",
            icon: <FileText className="w-5 h-5" />,
        },
        {
            title: "AME Church Department of Christian Education",
            description: "Christian education resources and training materials.",
            url: "https://www.ameced.com/",
            icon: <ShieldCheck className="w-5 h-5" />,
        },
        {
            title: "Register to Vote (Florida)",
            description: "Register or update your voter information in Florida.",
            url: "https://registertovoteflorida.gov/",
            icon: <Vote className="w-5 h-5" />,
        },
        {
            title: "Check Voter Status & Polling Location",
            description: "Find your polling place, sample ballot, and election status.",
            url: "https://dos.myflorida.com/elections/for-voters/check-your-voter-status-and-polling-place/",
            icon: <MapPin className="w-5 h-5" />,
        },
        {
            title: "Vote-by-Mail Information",
            description: "Request, track, or learn about mail ballots in Florida.",
            url: "https://dos.myflorida.com/elections/for-voters/vote-by-mail/",
            icon: <Calendar className="w-5 h-5" />,
        },
        {
            title: "U.S. Passport Information",
            description: "Apply, renew, or track your U.S. passport.",
            url: "https://travel.state.gov/content/travel/en/passports.html",
            icon: <FileText className="w-5 h-5" />,
        },
        {
            title: "Immigration & Citizenship (USCIS)",
            description: "Official immigration forms, citizenship info, and case tracking.",
            url: "https://www.uscis.gov/",
            icon: <ShieldCheck className="w-5 h-5" />,
        },
        {
            title: "Social Security Services",
            description: "Replace cards, apply for benefits, and manage Social Security.",
            url: "https://www.ssa.gov/",
            icon: <FileText className="w-5 h-5" />,
        },
        {
            title: "Florida Disaster & Emergency Updates",
            description: "Hurricane alerts and emergency preparedness resources.",
            url: "https://www.floridadisaster.org/",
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
            <div className="bg-[#1B365D] text-white py-12 text-center mb-10">
                <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wide">Resources & Information</h1>
                <p className="mt-2 opacity-90 max-w-2xl mx-auto px-4">
                    Providing the East Conference with the tools and information needed for active Lay Ministry and Civic Engagement.
                </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-6 mb-4">
                <a href="https://registertovoteflorida.gov/" target="_blank" className="bg-white text-[#1B365D] px-6 py-2 rounded font-bold shadow">
                    Register to Vote
                </a>
                <a href="https://travel.state.gov/content/travel/en/passports.html" target="_blank" className="bg-white text-[#1B365D] px-6 py-2 rounded font-bold shadow">
                    Apply for Passport
                </a>
                <a href="https://www.uscis.gov/" target="_blank" className="bg-white text-[#1B365D] px-6 py-2 rounded font-bold shadow">
                    Immigration Help
                </a>
            </div>

            <div className="max-w-6xl mx-auto px-6 pb-20 space-y-16">
                <section className="bg-white rounded-2xl p-8 border border-gray-200">
                    <h2 className="text-2xl font-bold text-[#1B365D] mb-4">
                        Important Life Documentation Checklist
                    </h2>
                    <ul className="space-y-3 text-gray-700 text-sm">
                        <li>✔ Birth Certificates (Certified Copies)</li>
                        <li>✔ Social Security Cards</li>
                        <li>✔ Valid State ID or Driver License</li>
                        <li>✔ Passport (for travel & identification)</li>
                        <li>✔ Voter Registration Confirmation</li>
                        <li>✔ Health Insurance Cards</li>
                        <li>✔ Emergency Contact List</li>
                    </ul>
                    <p className="mt-4 text-xs text-gray-500 italic">
                        Keep documents in a secure but accessible place, especially during hurricane season.
                    </p>
                </section>
                <section>
                    <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
                        <ShieldCheck className="text-[#1B365D] w-6 h-6" />
                        <h2 className="text-2xl font-bold text-gray-900">
                            Community Support Services
                        </h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">

                        {/* Financial Literacy */}
                        <a href="https://www.fdic.gov/resources/consumers/money-smart/" target="_blank" rel="noopener noreferrer">
                            <Card className="h-full border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">FDIC Money Smart</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Free financial literacy curriculum covering budgeting, credit, homeownership, and small business basics.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                        {/* Small Business Assistance */}
                        <a href="https://www.sba.gov/" target="_blank" rel="noopener noreferrer">
                            <Card className="h-full border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">U.S. Small Business Administration (SBA)</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Grants, loans, certifications, and business startup guidance.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                        {/* HBCU Scholarships */}
                        <a href="https://www.ed.gov/hbcu" target="_blank" rel="noopener noreferrer">
                            <Card className="h-full border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">HBCU Resources</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Federal information and support for Historically Black Colleges & Universities.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                        {/* Legal Aid & Expungement */}
                        <a href="https://www.floridabar.org/public/probono/" target="_blank" rel="noopener noreferrer">
                            <Card className="h-full border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">Legal Aid & Expungement Help</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Free or low-cost legal assistance and record expungement guidance in Florida.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                        {/* Census Info */}
                        <a href="https://www.census.gov/" target="_blank" rel="noopener noreferrer">
                            <Card className="h-full border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">U.S. Census Information</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Learn how census participation impacts funding, schools, and representation.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                        {/* 988 Crisis Line */}
                        <a href="https://988lifeline.org/" target="_blank" rel="noopener noreferrer">
                            <Card className="h-full border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">988 Mental Health Crisis Line</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Call or text 988 for immediate mental health crisis support.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                        {/* 211 Florida */}
                        <a href="https://www.211.org/" target="_blank" rel="noopener noreferrer">
                            <Card className="h-full border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">211 Community Services</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Connects individuals to housing, food, utility, and local assistance programs.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                    </div>
                </section>
                <section className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                    <h2 className="text-2xl font-bold text-[#1B365D] mb-6">
                        Education, FAFSA & Scholarships
                    </h2>

                    <div className="grid gap-6 md:grid-cols-2">

                        <a href="https://studentaid.gov/h/apply-for-aid/fafsa" target="_blank" rel="noopener noreferrer">
                            <Card className="border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">FAFSA – Federal Student Aid</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Apply for federal grants, loans, and work-study for college or career school.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                        <a href="https://www.fastweb.com/" target="_blank" rel="noopener noreferrer">
                            <Card className="border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">Scholarship Search Tools</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Search thousands of scholarships for high school seniors and college students.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                        <a href="https://www.floridastudentfinancialaidsg.org/" target="_blank" rel="noopener noreferrer">
                            <Card className="border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">Florida Student Financial Aid</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Bright Futures and other Florida-specific scholarship programs.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                    </div>

                    <p className="mt-6 text-sm text-gray-600 italic">
                        Encourage students to apply early and meet all deadlines. Many scholarships go unclaimed each year.
                    </p>
                </section>

                {/* Important Links Grid */}
                <section>
                    <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
                        <ExternalLink className="text-[#1B365D] w-6 h-6" />
                        <h2 className="text-2xl font-bold text-gray-900">Connectional Resources</h2>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                        {importantLinks.map((link, index) => (
                            <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="group">
                                <Card className="h-full border-l-4 border-l-[#1B365D] group-hover:shadow-lg transition-all duration-300">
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
                <section>
                    <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
                        <ShieldCheck className="text-[#1B365D] w-6 h-6" />
                        <h2 className="text-2xl font-bold text-gray-900">Know Your Rights & Civic Education</h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        <Card className="border-l-4 border-l-[#1B365D]">
                            <CardContent className="p-6">
                                <h3 className="font-bold text-lg text-[#1B365D]">
                                    Voter Rights Information
                                </h3>
                                <p className="text-gray-600 text-sm mt-2">
                                    Learn your rights at the polls, including ID requirements,
                                    assistance at voting locations, and how to report issues.
                                </p>
                                <a
                                    href="https://dos.myflorida.com/elections/for-voters/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#1B365D] font-semibold text-sm mt-3 inline-block underline"
                                >
                                    Visit Florida Division of Elections
                                </a>
                            </CardContent>
                        </Card>

                        <Card className="border-l-4 border-l-[#1B365D]">
                            <CardContent className="p-6">
                                <h3 className="font-bold text-lg text-[#1B365D]">
                                    Federal Benefits & Assistance
                                </h3>
                                <p className="text-gray-600 text-sm mt-2">
                                    Access information about Medicare, Medicaid, veterans benefits,
                                    housing assistance, and more.
                                </p>
                                <a
                                    href="https://www.usa.gov/benefits"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#1B365D] font-semibold text-sm mt-3 inline-block underline"
                                >
                                    Visit USA.gov Benefits
                                </a>
                            </CardContent>
                        </Card>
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
                                <span className="text-sm font-bold bg-[#1B365D] text-white px-3 py-1 rounded">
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