import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {Clock, Globe, MapPin,} from "lucide-react";
import {Link} from "react-router-dom";
import "./eastconferencechurchs.css";

export function EastConferenceChurchs() {
    const suwanneeNorthServices = [
        // existing entries …,

        {
            title: "Greater Grant Memorial AME, Jacksonville",
            time: "",
            location: "5533 Gilchrist Rd, Jacksonville, FL 32219",
            description: ""
        },
        {
            title: "Historic Mount Zion AME, Jacksonville",
            time: "",
            location: "201 E Beaver St, Jacksonville, FL 32202",  // from Wikipedia :contentReference[oaicite:0]{index=0}
            description: ""
        },
        {
            title: "Greater Payne AME, Jacksonville",
            time: "",
            location: "1230 Claudia Spencer St, Jacksonville, FL 32206",  // from Greater Payne website :contentReference[oaicite:1]{index=1}
            description: ""
        },
        {
            title: "Mother Midway AME, Jacksonville",
            time: "",
            location: "1456 Van Buren St, Jacksonville, FL 32206",  // from Visit Jacksonville / MapQuest :contentReference[oaicite:2]{index=2}
            description: ""
        },
        {
            title: "New Fountain Chapel AME, Jacksonville",
            time: "",
            location: "737 Jessie St, Jacksonville, FL 32206",  // from HolyConnection / MapQuest :contentReference[oaicite:3]{index=3}
            description: ""
        },
        {
            title: "Mount Zion AME, Lawtey",
            time: "",
            location: "2229 Lake St, Lawtey, FL 32058",  // from Shepherd’s Stream directory :contentReference[oaicite:4]{index=4}
            description: ""
        },
        {
            title: "Saint Andrew AME, Jacksonville Beach",
            time: "",
            location: "125 9th St S, Jacksonville Beach, FL 32250",  // MapQuest / directory :contentReference[oaicite:5]{index=5}
            description: ""
        },
        {
            title: "Greater New Bethel AME, Live Oak",
            time: "",
            location: "524 Lisle St, Live Oak, FL 32064",  // from Florida business filings :contentReference[oaicite:6]{index=6}
            description: ""
        },

        // For the remaining churches, location is currently unknown / not reliably verified:
        { title: "Ebenezer AME, Live Oak", time: "", location: "", description: "" },
        { title: "Roberts Mount Pisgah AME, Atlantic Beach", time: "", location: "", description: "" },
        { title: "Mount Olive AME, Jacksonville", time: "", location: "", description: "" },
        { title: "Bethlehem AME, McAlpin", time: "", location: "", description: "" },
        { title: "Macedonia AME, Fernandina Beach", time: "", location: "", description: "" },
        { title: "Mount Pisgah AME, Starke", time: "", location: "", description: "" },
        { title: "New Bethel AME, Jasper", time: "", location: "", description: "" },
        { title: "Bethel AME, Jennings", time: "", location: "", description: "" },
        { title: "New Bethel AME, White Springs", time: "", location: "", description: "" },
        { title: "Union Community AME, Jacksonville", time: "", location: "", description: "" },
        { title: "New Bethel AME, Callahan", time: "", location: "", description: "" },
        { title: "New Bethel AME, Jacksonville", time: "", location: "", description: "" },
        { title: "Allen Chapel AME, Live Oak", time: "", location: "", description: "" },
        { title: "Prince Chapel AME, Fernandina Beach", time: "", location: "", description: "" },
        { title: "Greater Allen Chapel AME, Starke", time: "", location: "", description: "" },
        { title: "Mount Zion Olive AME, Live Oak", time: "", location: "", description: "" },
        { title: "Mount Pleasant AME, Jasper", time: "", location: "", description: "" },
        { title: "Saint James AME, Live Oak", time: "", location: "", description: "" },
        { title: "Saint James AME, Lake Butler", time: "", location: "", description: "" },
        { title: "Fort Union AME, Live Oak", time: "", location: "", description: "" },
        { title: "Collins Chapel AME, Baldwin", time: "", location: "", description: "" }
    ];
    const southDistrict = [
        {
            title: "Peck AME Church",
            location: "516 South 10th Street, Fernandina Beach, FL 32034",
            pastor: "",
            time: "",
            description: "Historic AME congregation established in 1895."
        },

        // ST. JOHNS COUNTY

        {
            title: "St. Mary's AME Church",
            location: "St. Augustine, FL",
            pastor: "",
            time: "",
            description: ""
        },

        // PUTNAM COUNTY

        {
            title: "Mt. Tabor AME Church",
            location: "Palatka, FL",
            pastor: "",
            time: "",
            description: ""
        },

        // BRADFORD COUNTY

        {
            title: "Bethel AME Church",
            location: "Starke, FL",
            pastor: "",
            time: "",
            description: ""
        },

        // BAKER COUNTY

        {
            title: "St. Paul AME Church",
            location: "Macclenny, FL",
            pastor: "",
            time: "",
            description: ""
        },

        // FLAGLER COUNTY

        {
            title: "St. James AME Church",
            location: "Bunnell, FL",
            pastor: "",
            time: "",
            description: ""
        },

        // LEVY COUNTY

        {
            title: "St. Paul AME Church",
            location: "Chiefland, FL",
            pastor: "",
            time: "",
            description: ""
        },

        // DIXIE COUNTY

        {
            title: "Mt. Zion AME Church",
            location: "Cross City, FL",
            pastor: "",
            time: "",
            description: ""
        }
    ];

    const alachuaCentralDistrict = [
        {
            title: "St. Paul AME, Jacksonville",
            location: "6910 New Kings Road, Jacksonville, FL 32219",
            pastor: "Rev. Dr. Willie N. Barnes, Jr.",
            time: "9:30am EST Sunday Online and in-person",
            website: "https://stpaulamejax.com/",
            description: "Bible Study\n" +
                "\n" +
                "Wednesdays at 12pm\n" +
                "\n" +
                "1st Wednesdays 7pm\n" +
                "\n" +
                "(October-May)"
        },
        {
            title: "Greater Bethel AME, Gainesville",
            location: "701 SE 43rd St, Gainesville, FL 32641",
            pastor: "Rev. Ron Rawls",
            time: "10:45am EST Sunday Online and in-person",
            website: "https://www.gbgville.com/",
            description: ""
        },

        {
            title: "New Bethel AME-Tyler Street, Jacksonville",
            location: "1231 Tyler St, Jacksonville, FL 32209",
            pastor:"Rev. Dr. Helen D. Jackson",
            time: "",
            description: ""
        },
        {
            title: "New Mount Moriah AME, Jacksonville",
            location: "880 Melson Ave, Jacksonville, FL 32254",
            pastor:"Rev. Sha'Reff A. Rashad",
            time: "",
            description: ""
        },
        {
            title: "New Mount Pisgah AME, Lake City",
            location: "345 NE Washington Street, Lake City, Fl 32055",
            pastor: "Rev. Jon A. Ingraham",
            time: "",
            description: ""
        },
        {
            title: "Mount Olive AME, Gainesville",
            location: "721 SE 8th Street, Gainesville, FL 32601",
            pastor:"Rev. John D. Williams, Sr.",
            time: "",
            description: ""
        },
        {
            title: "Allen Chapel AME-Swan Street, Jacksonville",
            location: "1529 Swan Street, Jacksonville, FL 32205 ",
            pastor: "Rev. Dr. Leslie C. Washington",
            time: "",
            description: ""
        },
        {
            title: "New Saint James AME, Jacksonville",
            location: "2128 Forest Street, Jacksonville, FL 32204",
            pastor:"TBD",
            time: "",
            description: ""
        },
        {
            title: "Mount Zion AME, Hawthorne",
            location: "7220 SE 225th Terrace,Hawthorne,FL 32640 ",
            pastor:"Rev. Carl L. Smart",
            time: "",
            description: ""
        },
        {
            title: "Bethel AME, Lake City",
            location: "838 SW 242 A ,Lake City, FL 32025 ",
            pastor:"Rev. Jessie L. Steele",
            time: "",
            description: ""
        },
        {
            title: "Union AME, Lake City",
            location: "357 NW Queen Rd, Lake City, FL 32055",
            pastor:"Rev. Raynetta L. Pandley",
            time: "",
            description: ""
        },
        {
            title: "Atlas AME, Gainesville",
            location: "19917 NE 13th St, Gainesville, FL 32602",
            pastor: "Rev. George C. Pratt",
            time: "",
            description: ""
        },
        {
            title: "Mount Olive AME, Evinston",
            location: "8216 SE 185th Ave, Evinston, FL 32633",
            pastor: "Rev. David W. Green, Jr.",
            time: "",
            description: ""
        },
        {
            title: "AME Church of the Master, Jacksonville",
            location: "5637 Vernon Rd, Jacksonville, FL 32209",
            pastor: "Rev. Lavern D. Glasco",
            time: "",
            description: ""
        },
        {
            title: "Allen Chapel AME, High Springs",
            location: "10 SE MLK Drive, High Springs, FL",
            pastor: "Rev. Brenda D. McCaslin ",
            time: "",
            description: ""
        },
        {
            title: "Saint Luke AME, Alachua",
            location: "14950 MLK Blvd. Alachua,Fl. 32615 ",
            pastor: "Rev. Dr. Debra W. King",
            time: "",
            description: ""
        },
        {
            title: "Bethel AME, Lacrosse",
            location: "670 Water Oak Avenue LaCrosse,Fl. 32658 ",
            pastor: "Rev. Brenda D. McCaslin",
            time: "",
            description: ""
        },
        {
            title: "Mount Tabor AME, Lake City",
            location: "519 SW L M Aaron Drive Lake City,Fl.32056",
            pastor: "TBD",
            time: "",
            description: ""
        },
        {
            title: "Saint Paul AME Windsor, Gainesville",
            location: "CR 1474 93 93 132 Terrace Gainesville,Fl. 32666 ",
            pastor: "Rev. John E. Brown",
            time: "",
            description: ""
        },
        {
            title: "Mount Pisgah AME, Archer",
            location: "",
            pastor: "Rev. Michelle Smith-Barton ",
            time: "",
            description: ""
        }
    ];

    function DistrictSection({ title, churches, link }: {
        title: string;
        churches: any[];
        link?: string;
    }) {
        return (
            // <div className="mb-24">
            //     <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-gray-100 pb-6">
            //         <div>
            //             <h2 className="text-3xl font-bold text-[#1B365D] mb-2">{title}</h2>
            //             <p className="text-gray-500 italic">Serving {churches.length} congregations</p>
            //         </div>
            //         {link && (
            //             <Link to={link} className="text-[#D4AF37] font-semibold hover:underline mt-4 md:mt-0">
            //                 View District Details →
            //             </Link>
            //         )}
            //     </div>
            <div className="district-header-container">
                <div className="district-header-flex">
                    <div>
                        <h2 className="district-title">{title}</h2>
                        <p className="district-subtitle">
                            Serving {churches.length} congregations
                        </p>
                    </div>

                    {link && (
                        <Link to={link} className="district-link">
                            View District Details →
                        </Link>
                    )}
                </div>

                {/* Your Church Grid would follow here */}


                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {churches.map((church, index) => (
                        <Card key={index} className="group flex flex-col justify-between border-none shadow-sm hover:shadow-xl transition-all duration-300 bg-white overflow-hidden">
                            {/* Decorative Top Bar */}
                            <div className="h-1.5 bg-[#1B365D] group-hover:bg-[#D4AF37] transition-colors" />

                            <CardHeader className="pb-2">
                                {church.pastor && (
                                    <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold mb-1 block">
                                    {church.pastor}
                                </span>
                                )}
                                <CardTitle className="text-xl text-[#1B365D] leading-tight">
                                    {church.title}
                                </CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-4 pt-0">
                                {church.location ? (
                                    <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg group-hover:bg-blue-50 transition-colors">
                                        <MapPin className="h-5 w-5 text-[#D4AF37] shrink-0" />
                                        <div className="flex flex-col">
                                            <span className="text-xs text-gray-400 uppercase font-bold">Location</span>
                                            <span className="text-sm text-gray-700">{church.location}</span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="h-[60px] flex items-center justify-center border-2 border-dashed border-gray-100 rounded-lg">
                                        <span className="text-gray-400 text-xs italic">Address Coming Soon</span>
                                    </div>
                                )}

                                {/* Action Row */}
                                <div className="flex gap-2 pt-2">
                                    {church.location && (
                                        <a
                                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(church.title + " " + church.location)}`}
                                            target="_blank"
                                            className="flex-1 bg-[#1B365D] text-white text-center py-2 rounded text-xs font-medium hover:bg-opacity-90 transition-all"
                                        >
                                            Directions
                                        </a>
                                    )}
                                    {church.website && (
                                        <a
                                            href={church.website}
                                            target="_blank"
                                            className="flex-1 border border-[#1B365D] text-[#1B365D] text-center py-2 rounded text-xs font-medium hover:bg-[#1B365D] hover:text-white transition-all"
                                        >
                                            Website
                                        </a>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }


    return (
        // <section className="py-20 bg-[#F8FAFC]">
        //     <div className="container mx-auto px-6">
        //         {/* Welcome Hero */}
        //         <div className="relative bg-[#1B365D] rounded-3xl p-12 mb-20 overflow-hidden shadow-2xl">
        //             {/* Background Decorative Circles */}
        //             <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-white/5 rounded-full" />
        //             <div className="absolute bottom-[-10%] left-[-5%] w-48 h-48 bg-[#D4AF37]/10 rounded-full" />
        //
        //             <div className="relative z-10 max-w-2xl text-left">
        //                 <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
        //                     Find Your Spiritual Home
        //                 </h1>
        //                 <p className="text-blue-100 text-lg mb-8 leading-relaxed">
        //                     The East Conference is home to vibrant AME congregations across North and Central Florida.
        //                     Select a district below to find service times, locations, and leadership.
        //                 </p>
        //                 <div className="flex flex-wrap gap-4">
        //             <span className="px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white text-sm">
        //                 📍 3 Districts
        //             </span>
        //                     <span className="px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white text-sm">
        //                 ⛪️ 50+ Churches
        //             </span>
        //                 </div>
        //             </div>
        //         </div>
        <section className="welcome-section">
            <div className="container mx-auto px-6">
                {/* Welcome Hero */}
                <div className="welcome-hero">
                    {/* Background Decorative Circles */}
                    <div className="circle-decoration circle-top" />
                    <div className="circle-decoration circle-bottom" />

                    <div className="hero-content">
                        <h1 className="hero-title">
                            Find Your Spiritual Home
                        </h1>
                        <p className="hero-description">
                            The East Conference is home to vibrant AME congregations across North and Central Florida.
                            Select a district below to find service times, locations, and leadership.
                        </p>
                        <div className="badge-container">
                    <span className="hero-badge">
                        📍 3 Districts
                    </span>
                            <span className="hero-badge">
                        ⛪️ 50+ Churches
                    </span>
                        </div>
                    </div>
                </div>


                <DistrictSection
                    title="Suwannee–North District"
                    churches={suwanneeNorthServices}
                    link="/SuwanneeNorth"
                />

                <DistrictSection
                    title="Alachua–Central District"
                    churches={alachuaCentralDistrict}
                    link="/AlachuaCentral"
                />

                <DistrictSection
                    title="South District"
                    churches={southDistrict}
                    link="/South"
                />

            </div>
        </section>
    );
}