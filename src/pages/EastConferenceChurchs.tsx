import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {MapPin,} from "lucide-react";
import {Link} from "react-router-dom";
import "./eastconferencechurchs.css";

export function EastConferenceChurchs() {

    const suwanneeNorthServices = [
        {
            title: "Greater Grant Memorial AME",
            location: "5533 Gilchrist Rd, Jacksonville, FL 32219",
            serviceTime: "Sun: 10:30 AM",
            bibleStudy: "Sun: 9:00 AM",
            pastor: "Rev. Octavius Smith", //
            website: "",
            description: "Focuses on community outreach and spiritual growth."
        },
        {
            title: "Historic Mount Zion AME",
            location: "201 E Beaver St, Jacksonville, FL 32202",
            serviceTime: "Sun: 10:00 AM",
            bibleStudy: "Wed: 10:00 AM",
            pastor: "Rev. Dr. Victor D. Cole", //
            website: "",
            description: "Historic AME church with deep roots in Jacksonville."
        },
        {
            title: "Greater Payne AME",
            location: "1230 Claudia Spencer St, Jacksonville, FL 32206",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 6:00 PM",
            pastor: "Rev. Kennetta C. Carter", //
            website: "",
            description: "Active worship and service in the Eastside."
        },
        {
            title: "Mother Midway AME",
            location: "1456 Van Buren St, Jacksonville, FL 32206",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 7:00 PM",
            pastor: "Rev. Louis C. Kirkland", //
            website: "",
            description: "A historic AME congregation in Jacksonville."
        },
        {
            title: "Ebenezer AME",
            location: "508 SW 11th St, Live Oak, FL 32064",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 6:00 PM",
            pastor: "Rev. Jeffrey Graham", //
            website: "",
            description: "Part of the Suwannee North cluster serving Live Oak."
        },
        {
            title: "New Fountain Chapel AME",
            location: "737 Jessie St, Jacksonville, FL 32206",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 6:30 PM",
            pastor: "Rev. Donald Rocker", //
            website: "",
            description: "Dedicated to teaching and community care."
        },
        {
            title: "Roberts Mount Pisgah AME",
            location: "115 5th St, Atlantic Beach, FL 32233",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 6:00 PM",
            pastor: "Rev. LaMone A. Gibson", //
            website: "",
            description: "Serving Atlantic Beach and surrounding communities."
        },
        {
            title: "Greater New Bethel AME",
            location: "524 Lisle St, Live Oak, FL 32064",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 6:30 PM",
            pastor: "Rev. Michael Ward", //
            website: "",
            description: "Cornerstone AME congregation in Live Oak."
        },
        {
            title: "Mount Olive AME",
            location: "841 Franklin St, Jacksonville, FL 32206",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 6:30 PM",
            pastor: "Rev. Chauncey Waley", //
            website: "",
            description: "Tradition-rich congregation in Jacksonville."
        },
        {
            title: "Saint Andrew AME",
            location: "125 9th St S, Jacksonville Beach, FL 32250",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 7:00 PM",
            pastor: "Rev. LaTefonie Gulama", //
            website: "",
            description: "Serving the Jacksonville Beach community."
        },
        {
            title: "Bethlehem AME",
            location: "16428 Bethlehem Ave, McAlpin, FL 32062",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 6:00 PM",
            pastor: "Rev. Anthony L. Newton", //
            website: "",
            description: "Serving McAlpin and surrounding areas."
        },
        {
            title: "Historic Macedonia AME",
            location: "202 S 9th St, Fernandina Beach, FL 32034",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 7:00 PM",
            pastor: "Rev. Christopher Thomas", //
            website: "",
            description: "Historic AME presence in Fernandina Beach."
        },
        {
            title: "Mount Pisgah AME",
            location: "321 S Water St, Starke, FL 32091",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 6:00 PM",
            pastor: "Rev. Nicole Pledger", //
            website: "",
            description: "Part of the Starke community."
        },
        {
            title: "New Bethel AME (Jasper)",
            location: "608 6th Ave SW, Jasper, FL 32052",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 6:00 PM",
            pastor: "Rev. Hardy Jenkins", //
            website: "",
            description: "Hamilton County AME ministry."
        },
        {
            title: "New Bethel AME (Jennings)",
            location: "501 W Orange Ave, Jennings, FL 32053",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Nekeshia S. Harris", //
            website: "",
            description: "Serving the Jennings area."
        },
        {
            title: "New Bethel AME (White Springs)",
            location: "16581 SE 113th Blvd, White Springs, FL 32096",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 6:00 PM",
            pastor: "Rev. Tracey Mills", //
            website: "",
            description: "AME ministry in White Springs."
        },
        {
            title: "New Bethel AME (New Berlin)",
            location: "Live Oak, FL 32064",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Dr. Rita Love", //
            website: "",
            description: "Church serving the New Berlin community within Suwannee North."
        },
        {
            title: "Union Community AME",
            location: "5020 Shannon Ridge Dr, Jacksonville, FL 32277",
            serviceTime: "Sun: 10:00 AM",
            bibleStudy: "Wed: 7:00 PM",
            pastor: "Rev. Stephanie McGhee", //
            website: "",
            description: "Urban AME congregation in Jacksonville."
        },
        {
            title: "Allen Chapel AME (Live Oak)",
            location: "Live Oak, FL 32064",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Terrell L. Blair, Sr.", //
            website: "",
            description: "Live Oak AME church presence."
        },
        {
            title: "Mount Zion Olive AME",
            location: "Live Oak, FL 32060",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Thu: 6:00 PM",
            pastor: "Rev. Charles Burke*", //
            website: "",
            description: "Serving rural Live Oak area."
        },
        {
            title: "Mount Pleasant AME",
            location: "Jasper, FL 32052",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 5:00 PM",
            pastor: "Rev. Lisa Darling", //
            website: "",
            description: "Rural AME church in Jasper."
        },
        {
            title: "Saint James AME (Live Oak)",
            location: "Live Oak, FL 32060",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 6:30 PM",
            pastor: "Rev. Marvin Bouquette", //
            website: "",
            description: "Part of the Suwannee North cluster."
        },
        {
            title: "Saint James AME (Lake Butler)",
            location: "2905 SW 2nd Ave, Lake Butler, FL 32054",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 6:00 PM",
            pastor: "Rev. Willie Williams", //
            website: "",
            description: "Serving the Lake Butler community."
        },
        {
            title: "Fort Union AME",
            location: "Live Oak, FL 32060",
            serviceTime: "Sun: TBD",
            bibleStudy: "Tue: 6:00 PM",
            pastor: "Rev. Charles Burke*", //
            website: "",
            description: "Serving northern Suwannee County."
        },
        {
            title: "Collins Chapel AME",
            location: "630 Marion St, Baldwin, FL 32234",
            serviceTime: "Sun: 11:00 AM",
            bibleStudy: "Wed: 12:00 PM",
            pastor: "TBD", //
            website: "",
            description: "Sunday worship in Baldwin."
        },
        {
            title: "New Bethel AME (Callahan)",
            location: "Callahan, FL",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Marva T. Mitchell*", //
            website: "",
            description: "Serving the Callahan community."
        },
        {
            title: "Mount Zion AME (Lawtey)",
            location: "Lawtey, FL",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Dr. Jacqueline DuPree", //
            website: "",
            description: "Part of the Suwannee North district in Lawtey."
        },
        {
            title: "Prince Chapel AME (Nassauville)",
            location: "Nassauville, FL",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Karl Brown, Sr.", //
            website: "",
            description: "Serving the Nassauville community."
        },
        {
            title: "Greater Allen Chapel AME",
            location: "Starke, FL",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Dr. Cynthia Bailey", //
            website: "",
            description: "AME ministry in the Starke area."
        },
        {
            title: "Bethel AME (Bellville)",
            location: "Jennings, FL",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Nekeshia S. Harris", //
            website: "",
            description: "Serving the Bellville/Jennings community."
        }
    ];
    const southDistrict = [
        {
            title: "St. Stephen AME",
            location: "913 W. 5th Street, Jacksonville, FL 32209",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Jarre B. Washington",
            website: "",
            description: "An AME congregation serving the Jacksonville community."
        },
        {
            title: "Wayman Temple AME",
            location: "8855 Sanchez Road, Jacksonville, FL 32217",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Dr. Mark Griffin",
            website: "https://wayman.org/ministries/",
            description: "A prominent Jacksonville ministry with secondary campus at 1176 Labelle Street."
        },
        {
            title: "First AME",
            location: "91 Old Kings Rd, Palm Coast, FL 32135",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Dr. Melvin Kennerly",
            website: "",
            description: "The First AME presence in the Palm Coast area."
        },
        {
            title: "St. Paul AME (St. Augustine)",
            location: "85 M.L. King Ave, St. Augustine, FL 32084",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Dr. Alesia Ford-Burse",
            website: "",
            description: "Located in historic St. Augustine."
        },
        {
            title: "St. James AME (Orange Park)",
            location: "535 McIntosh Ave, Orange Park, FL 32073",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Jeffrey Dove",
            website: "",
            description: "Serving the Orange Park community."
        },
        {
            title: "Mt. Zion AME (Southside)",
            location: "3811 St. Augustine Rd, Jacksonville, FL 32207",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. George Hartsfield",
            website: "",
            description: "The Southside Jacksonville campus of Mt. Zion."
        },
        {
            title: "Philip R. Cousin AME",
            location: "2625 Orange Picker Rd, Jacksonville, FL 32223",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Roger L.D. Williams, Esq.",
            website: "",
            description: "Serving the Mandarin/South Jacksonville area."
        },
        {
            title: "Bethel AME (Palatka)",
            location: "719 Reid Street, Palatka, FL 32177",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Mandella P. Smith",
            website: "",
            description: "A historic congregation in Palatka dating back to 1866."
        },
        {
            title: "Greater New Hope AME",
            location: "2708 North Davis Street, Jacksonville, FL 32209",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Anthony Rogers",
            website: "",
            description: "An active AME community in Jacksonville."
        },
        {
            title: "Mt. Zion AME (Hastings)",
            location: "Hastings, FL 32145",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. D’Mrtri Burke",
            website: "",
            description: "Serving the Hastings community."
        },
        {
            title: "New Bethel AME (San Mateo)",
            location: "154 N. Boundary Ave, San Mateo, FL 32187",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Charlettaa Robinson",
            website: "",
            description: "AME ministry in San Mateo."
        },
        {
            title: "Mt. Zion AME (Green Cove Springs)",
            location: "Green Cove Springs, FL 32043",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. George L. Reed, Jr.",
            website: "",
            description: "Serving the Green Cove Springs community."
        },
        {
            title: "St. Luke AME",
            location: "694 Pearl Street, St. Augustine, FL",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Steffanie Ramsey",
            website: "",
            description: "Part of the St. Augustine AME ministerial community."
        },
        {
            title: "Hurst Chapel AME",
            location: "85 East Bernard St, St. Augustine, FL 32084",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Rosalynn Long",
            website: "",
            description: "Worship and service in St. Augustine."
        },
        {
            title: "New Zion AME",
            location: "182295 NE 75th Street, Williston, FL 32696",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Elizabeth Carnegie",
            website: "",
            description: "Serving the Williston area."
        },
        {
            title: "Allen Chapel AME (Williston)",
            location: "48 NE 9th Street, Williston, FL 32696",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Keith Lowery",
            website: "",
            description: "A community church in Williston."
        },
        {
            title: "Greggs Temple AME",
            location: "1510 W 45th Street, Jacksonville, FL 32208",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. James Graham",
            website: "",
            description: "Dedicated to spiritual growth in Jacksonville."
        },
        {
            title: "Bethel AME (Trenton)",
            location: "Trenton, FL 32693",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Frank James",
            website: "",
            description: "Serving the Trenton community."
        },
        {
            title: "Mount Olive AME (East Palatka)",
            location: "115 Pine Street, East Palatka, FL 32131",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Holloway J. Samuel",
            website: "",
            description: "AME ministry in East Palatka."
        },
        {
            title: "Pleasant Grove AME",
            location: "Georgetown, FL 32139",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Titerian Fields",
            website: "",
            description: "Serving the Georgetown community."
        },
        {
            title: "New Hope AME (Bronson)",
            location: "515 School Street, Bronson, FL 32621",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Frank James",
            website: "",
            description: "A community-focused church in Bronson."
        },
        {
            title: "St. James AME (Welaka)",
            location: "Welaka, FL 32193",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Sandra Gilyard",
            website: "",
            description: "Serving the Welaka and San Mateo areas."
        },
        {
            title: "St. Paul AME (Atlantic Beach)",
            location: "1410 Pearl Street, Atlantic Beach, FL 32233",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Malinda Samuel",
            website: "",
            description: "Serving the Mayport and Atlantic Beach community."
        },
        {
            title: "Union Bethel AME",
            location: "Crescent City, FL 32112",
            serviceTime: "Sun: TBD",
            bibleStudy: "Wed: TBD",
            pastor: "Rev. Angela Scott",
            website: "",
            description: "AME ministry in Crescent City."
        }
    ];

    const alachuaCentralDistrict = [
        {
            title: "St. Paul AME, Jacksonville",
            location: "6910 New Kings Road, Jacksonville, FL 32219",
            pastor: "Rev. Dr. Willie N. Barnes, Jr.",
            time: "Sun: 9:30 AM (In-person & Online)",
            website: "https://stpaulamejax.com/",
            description: "Bible Study: Wednesdays at 12 PM; 1st Wednesdays at 7 PM (Oct-May)."
        },
        {
            title: "Greater Bethel AME, Gainesville",
            location: "701 SE 43rd St, Gainesville, FL 32641",
            pastor: "Rev. Ron Rawls",
            time: "Sun: 10:45 AM (In-person & Online)",
            website: "https://www.gbgville.com/",
            description: "Bible Study: Wednesdays at 6:30 PM."
        },
        {
            title: "New Bethel AME-Tyler Street, Jacksonville",
            location: "1231 Tyler St, Jacksonville, FL 32209",
            pastor: "Rev. Dr. Helen D. Jackson",
            time: "Sun: 11:00 AM",
            website: " ",
            description: "Bible Study: Wednesdays at 6:00 PM."
        },
        {
            title: "New Mount Moriah AME, Jacksonville",
            location: "880 Melson Ave, Jacksonville, FL 32254",
            pastor: "Rev. Sha'Reff A. Rashad",
            time: "Sun: 11:00 AM",
            website: " ",
            description: "Bible Study: Wednesdays at 7:00 PM."
        },
        {
            title: "New Mount Pisgah AME, Lake City",
            location: "345 NE Washington Street, Lake City, FL 32055",
            pastor: "Rev. Jon A. Ingraham",
            time: "Sun: 10:00 AM",
            website: " ",
            description: "Bible Study: Tuesdays at 6:00 PM."
        },
        {
            title: "Mount Olive AME, Gainesville",
            location: "721 SE 8th Street, Gainesville, FL 32601",
            pastor: "Rev. John D. Williams, Sr.",
            time: "Sun: 11:00 AM",
            website: " ",
            description: "Bible Study: Wednesdays at 6:00 PM."
        },
        {
            title: "Allen Chapel AME-Swan Street, Jacksonville",
            location: "1529 Swan Street, Jacksonville, FL 32205",
            pastor: "Rev. Dr. Leslie C. Washington",
            time: "Sun: 11:00 AM",
            website: " ",
            description: "Bible Study: Wednesdays at 12:00 PM."
        },
        {
            title: "New Saint James AME, Jacksonville",
            location: "2128 Forest Street, Jacksonville, FL 32204",
            pastor: "Rev. Dr. Kimberly L. Shackleford",
            time: "Sun: 11:00 AM",
            website: "",
            description: "Bible Study: Wednesdays at 6:30 PM."
        },
        {
            title: "Mount Zion AME, Hawthorne",
            location: "7220 SE 225th Terrace, Hawthorne, FL 32640",
            pastor: "Rev. Carl L. Smart",
            time: "Sun: 11:00 AM",
            website: "",
            description: "Bible Study: Wednesdays at 6:00 PM."
        },
        {
            title: "Bethel AME, Lake City",
            location: "838 SW 242 A, Lake City, FL 32025",
            pastor: "Rev. Jessie L. Steele",
            time: "Sun: 11:00 AM",
            website: "",
            description: "Bible Study: Wednesdays at 7:00 PM."
        },
        {
            title: "Union AME, Lake City",
            location: "357 NW Queen Rd, Lake City, FL 32055",
            pastor: "Rev. Raynetta L. Pandley",
            time: "Sun: 11:00 AM",
            website: "",
            description: "Bible Study: Wednesdays at 6:00 PM."
        },
        {
            title: "Atlas AME, Gainesville",
            location: "19917 NE 13th St, Gainesville, FL 32609",
            pastor: "Rev. George C. Pratt",
            time: "Sun: 11:00 AM",
            website: "",
            description: "Bible Study: Thursdays at 6:00 PM."
        },
        {
            title: "Mount Olive AME, Evinston",
            location: "8216 SE 185th Ave, Evinston, FL 32633",
            pastor: "Rev. David W. Green, Jr.",
            time: "Sun: 11:00 AM",
            website: " ",
            description: "Bible Study: Tuesdays at 6:30 PM."
        },
        {
            title: "AME Church of the Master, Jacksonville",
            location: "5637 Vernon Rd, Jacksonville, FL 32209",
            pastor: "Rev. Lavern D. Glasco",
            time: "Sun: 10:00 AM",
            website: " ",
            description: "Bible Study: Wednesdays at 7:00 PM."
        },
        {
            title: "Allen Chapel AME, High Springs",
            location: "10 SE MLK Drive, High Springs, FL 32643",
            pastor: "Rev. Brenda D. McCaslin",
            time: "Sun: 11:00 AM (1st & 3rd Sundays)",
            website: "",
            description: "Part of a circuit with Bethel Lacrosse."
        },
        {
            title: "Saint Luke AME, Alachua",
            location: "14950 MLK Blvd. Alachua, FL 32615",
            pastor: "Rev. Dr. Debra W. King",
            time: "Sun: 11:00 AM",
            website: " ",
            description: "Bible Study: Wednesdays at 6:30 PM."
        },
        {
            title: "Bethel AME, Lacrosse",
            location: "670 Water Oak Avenue, LaCrosse, FL 32658",
            pastor: "Rev. Brenda D. McCaslin",
            time: "Sun: 11:00 AM (2nd & 4th Sundays)",
            website: "",
            description: "Circuit church; rotates with Allen Chapel High Springs."
        },
        {
            title: "Mount Tabor AME, Lake City",
            location: "519 SW L M Aaron Drive, Lake City, FL 32056",
            pastor: "Rev. Dr. Nathaniel Moore",
            time: "Sun: 11:00 AM",
            website: "",
            description: "Bible Study: Wednesdays at 6:00 PM."
        },
        {
            title: "Saint Paul AME Windsor, Gainesville",
            location: "13200 SE CR 1474, Hawthorne, FL 32640",
            pastor: "Rev. John E. Brown",
            time: "Sun: 11:00 AM",
            website: "",
            description: "Community focused rural ministry."
        },
        {
            title: "Mount Pisgah AME, Archer",
            location: "12351 SW State Rd 45, Archer, FL 32618",
            pastor: "Rev. Michelle Smith-Barton",
            time: "Sun: 11:00 AM",
            website: " ",
            description: "Bible Study: Wednesdays at 6:00 PM."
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