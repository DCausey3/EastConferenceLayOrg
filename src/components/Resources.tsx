'use client';
import { Card, CardContent } from "./ui/card";
import {
    ExternalLink,
    Calendar,
    FileText,
    Vote,
    ShieldCheck,
    MapPin,
    GraduationCap,
    LifeBuoy,
    HeartPulse,
    Video
} from "lucide-react";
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
            title: "11th Episcopal District Lay Organization",
            description: "Official portal for Lay activities within the 11th District.",
            url: "http://www.eedlo.org/",
            icon: <ShieldCheck className="w-5 h-5" />,
        },
        {
            title: "AME Church Dept. of Christian Education",
            description: "Christian education resources and training materials.",
            url: "https://www.ameced.com/",
            icon: <GraduationCap className="w-5 h-5" />,
        },
        {
            title: "Lay Manual & Constitution",
            description: "Access official governing documents of the Lay Organization.",
            url: "/constitution",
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

    const electionDates = [
        { event: "Primary Election Voter Registration Deadline", date: "July 20, 2026" },
        { event: "Florida Primary Election", date: "August 18, 2026" },
        { event: "General Election Voter Registration Deadline", date: "October 5, 2026" },
        { event: "General Election Day", date: "November 3, 2026" },
    ];
    return (
        <div className="bg-white min-h-screen">
            {/* Page Header */}
            <div className="bg-[#1B365D] text-white py-16 text-center shadow-inner">
                <h1 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight">Resources & Information</h1>
                <p className="mt-4 opacity-90 max-w-2xl mx-auto px-6 text-lg">
                    Empowering the East Conference through Ministry, Education, and Civic Engagement.
                </p>

                {/* Quick Action Floating Buttons */}
                <div className="flex flex-wrap justify-center gap-4 mt-10">
                    <a href="https://registertovoteflorida.gov/" target="_blank" rel="noreferrer" className="bg-white text-[#1B365D] hover:bg-gray-100 px-8 py-3 rounded-full font-bold shadow-lg transition-transform hover:scale-105">
                        Register to Vote
                    </a>
                    <a href="https://travel.state.gov/content/travel/en/passports.html" target="_blank" rel="noreferrer" className="bg-white text-[#1B365D] hover:bg-gray-100 px-8 py-3 rounded-full font-bold shadow-lg transition-transform hover:scale-105">
                        Passport Services
                    </a>
                    <a href="https://www.uscis.gov/" target="_blank" rel="noreferrer" className="bg-white text-[#1B365D] hover:bg-gray-100 px-8 py-3 rounded-full font-bold shadow-lg transition-transform hover:scale-105">
                        Immigration Support
                    </a>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 pb-24 -mt-8">

                {/* Life Documentation Checklist */}
                <section className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-xl relative z-10 mb-20">
                    <div className="flex items-center gap-3 mb-6">
                        <FileText className="text-red-600 w-8 h-8" />
                        <h2 className="text-3xl font-bold text-[#1B365D]">Emergency & Vital Records Checklist</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <ul className="space-y-4 text-gray-700 font-medium">
                            <li className="flex items-center gap-2">🔹 Birth Certificates (Certified)</li>
                            <li className="flex items-center gap-2">🔹 Social Security Cards</li>
                            <li className="flex items-center gap-2">🔹 Valid State ID / Driver License</li>
                            <li className="flex items-center gap-2">🔹 Passport & Travel Docs</li>
                        </ul>
                        <ul className="space-y-4 text-gray-700 font-medium">
                            <li className="flex items-center gap-2">🔹 Voter Registration Cards</li>
                            <li className="flex items-center gap-2">🔹 Health Insurance / Medicare Cards</li>
                            <li className="flex items-center gap-2">🔹 Emergency Contact List</li>
                            <li className="flex items-center gap-2 text-red-600 font-bold">🔹 Hurricane Preparedness Plan</li>
                        </ul>
                    </div>
                    <p className="mt-8 text-sm text-gray-500 italic border-t pt-4">
                        Tip: Store these in a waterproof, fireproof "Go-Bag" for quick access during Florida's hurricane season.
                    </p>
                </section>
                {/* Biennial Convention Webinar Replay */}
                <section className="mb-20">
                    <div className="flex items-center gap-3 mb-8 border-b-2 border-gray-100 pb-4">
                        <Video className="text-[#1B365D] w-7 h-7" />
                        <h2 className="text-3xl font-bold text-gray-900">40th Biennial Convention Webinar</h2>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-2 items-start">
                        {/* Video Embed */}
                        <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 aspect-video">
                            <iframe
                                className="w-full h-full"
                                src="https://www.youtube.com/embed/fJ1EPqKidag?si=kNO14_OI-AMW1WC9"
                                title="YouTube video player"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>

                        {/* Key Facts Recap */}
                        <Card className="border-l-8 border-l-[#1B365D] shadow-sm">
                            <CardContent className="p-6 space-y-4">
                                <h3 className="font-bold text-xl text-[#1B365D]">
                                    Johannesburg, South Africa — August 8–11, 2027
                                </h3>
                                <p className="text-gray-600 text-sm italic">
                                    Theme: "Exceedingly and Abundantly — We Are Building a Movement"
                                </p>
                                <ul className="space-y-2 text-gray-700 text-sm">
                                    <li>🔹 First-ever CLO Biennial held on African soil</li>
                                    <li>🔹 Registration: $300 through Feb 28, 2027 → $350 after, through June 30, 2027</li>
                                    <li>🔹 Venue: Sandton Convention Center, with 3 contracted hotels nearby</li>
                                    <li>🔹 Delta offers a daily nonstop ATL → Johannesburg flight (~15.5 hrs)</li>
                                    <li>🔹 South Africa confirmed low-risk for Ebola; on-site medical support provided</li>
                                    <li>🔹 Delegates register through their Episcopal District registrar</li>
                                </ul>
                                <p className="text-xs text-gray-500 pt-2 border-t">
                                    Watch the full webinar above for detailed health, travel, and booking guidance.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </section>
                {/* Connectional Resources */}
                <section className="mb-20">
                    <div className="flex items-center gap-3 mb-8 border-b-2 border-gray-100 pb-4">
                        <ShieldCheck className="text-[#1B365D] w-7 h-7" />
                        <h2 className="text-3xl font-bold text-gray-900">Connectional AME Resources</h2>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2">
                        {importantLinks.map((link, index) => (
                            <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="group">
                                <Card className="h-full border-l-8 border-l-[#1B365D] hover:bg-slate-50 transition-all duration-300 shadow-sm hover:shadow-md">
                                    <CardContent className="p-6 flex items-center gap-6">
                                        <div className="p-4 bg-slate-100 text-[#1B365D] rounded-xl group-hover:bg-[#1B365D] group-hover:text-white transition-colors">
                                            {link.icon}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-xl text-[#1B365D] group-hover:underline">{link.title}</h3>
                                            <p className="text-gray-600 text-sm mt-1">{link.description}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </a>
                        ))}
                    </div>
                </section>
                {/* Community & Support Grid */}
                <section className="mb-20">
                    <div className="flex items-center gap-3 mb-8 border-b-2 border-gray-100 pb-4">
                        <LifeBuoy className="text-[#1B365D] w-7 h-7" />
                        <h2 className="text-3xl font-bold text-gray-900">Community Support Services</h2>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <ServiceCard title="988 Crisis Line" desc="24/7 mental health & suicide prevention support." url="https://988lifeline.org/" icon={<HeartPulse />} />
                        <ServiceCard title="211 Florida" desc="Help with housing, food, and utility assistance." url="https://www.211.org/" icon={<LifeBuoy />} />
                        <ServiceCard title="SBA Assistance" desc="Grants and loans for small business owners." url="https://www.sba.gov/" icon={<ExternalLink />} />
                        <ServiceCard title="Legal Aid" desc="Pro-bono legal services in Florida." url="https://www.floridabar.org/public/probono/" icon={<ShieldCheck />} />
                        <ServiceCard title="FDIC Money Smart" desc="Financial literacy and budgeting tools." url="https://www.fdic.gov/resources/consumers/money-smart/" icon={<FileText />} />
                        <ServiceCard title="Census Data" desc="How community participation drives funding." url="https://www.census.gov/" icon={<MapPin />} />
                    </div>
                </section>
                <section className="bg-slate-50 rounded-2xl p-8 border border-slate-200 mb-4">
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
                <section>
                    <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
                        <FileText className="text-[#1B365D] w-6 h-6" />
                        <h2 className="text-2xl font-bold text-gray-900">
                            College & Career Pathways
                        </h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 mb-4" >

                        {/* College Search Tool */}
                        <a href="https://collegescorecard.ed.gov/" target="_blank" rel="noopener noreferrer">
                            <Card className="h-full border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">College Scorecard</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Compare colleges by cost, graduation rate, earnings, and debt levels.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                        {/* Community & Technical Colleges */}
                        <a href="https://www.fldoe.org/schools/higher-ed/fl-college-system/about-us/colleges.stml" target="_blank" rel="noopener noreferrer">
                            <Card className="h-full border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">Florida College System</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Information on Florida community and state colleges offering 2-year and 4-year degrees.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                        {/* Career & Technical Education */}
                        <a href="https://www.careeronestop.org/" target="_blank" rel="noopener noreferrer">
                            <Card className="h-full border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">CareerOneStop</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Explore careers, certifications, apprenticeships, and salary data.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                        {/* Apprenticeships */}
                        <a href="https://www.apprenticeship.gov/" target="_blank" rel="noopener noreferrer">
                            <Card className="h-full border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">Registered Apprenticeships</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Find paid training programs in trades, healthcare, IT, and skilled careers.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                        {/* Trade Schools */}
                        <a href="https://www.fastweb.com/college-scholarships/articles/vocational-and-trade-school-scholarships" target="_blank" rel="noopener noreferrer">
                            <Card className="h-full border-l-4 border-l-[#1B365D] hover:shadow-lg transition">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-[#1B365D]">Skilled Trades Scholarships</h3>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Scholarships and funding opportunities for vocational and trade careers.
                                    </p>
                                </CardContent>
                            </Card>
                        </a>

                    </div>
                </section>
                <section>
                    <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4 ">
                        <ShieldCheck className="text-[#1B365D] w-6 h-6" />
                        <h2 className="text-2xl font-bold text-gray-900">Know Your Rights & Civic Education</h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 mb-4" >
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


                {/* Historical election dates retained for reference */}
                <section className="bg-[#1B365D] text-white rounded-3xl p-10 shadow-2xl mb-4">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                        <div>
                            <h2 className="text-3xl font-bold">2026 Civic Engagement Calendar (Archive)</h2>
                            <p className="text-blue-100">These election dates have passed. Visit the Florida Division of Elections for current information.</p>
                        </div>
                        <Vote className="w-12 h-12 text-blue-300 opacity-50 hidden md:block" />
                    </div>
                    <div className="grid gap-4">
                        {electionDates.map((item, index) => (
                            <div key={index} className="flex justify-between items-center bg-white/10 p-5 rounded-xl backdrop-blur-sm border border-white/20">
                                <span className="font-semibold text-lg">{item.event}</span>
                                <span className="bg-white text-[#1B365D] px-4 py-1 rounded-lg font-black text-sm">
                                    {item.date}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
}

// @ts-ignore
function ServiceCard({ title, desc, url, icon }) {
    return (
        <a href={url} target="_blank" rel="noopener noreferrer" className="block h-full group">
            <Card className="h-full border-t-4 border-t-[#1B365D] hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                    <div className="text-[#1B365D] mb-4 opacity-70 group-hover:opacity-100 transition-opacity">
                        {icon}
                    </div>
                    <h3 className="font-bold text-[#1B365D] mb-2 group-hover:underline">{title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </CardContent>
            </Card>
        </a>
    );
}