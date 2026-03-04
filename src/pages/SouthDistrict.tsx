import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { MapPin, Calendar, Users, Church, Heart, GraduationCap, FileText, Download } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "../components/ui/carousel";
import {useEffect} from "react";

export function SouthDistrict() {
    useEffect(() => {
        document.title = "South District | East Conference Lay";
    }, []);
    const heroImages = [
        {
            url:"/South/SouthDistrictHero.jpg",
            alt: "Training in church"
        }
    ];

    const communityImages = [
        {
            url: "https://images.unsplash.com/photo-1765947382559-93260e5d6c89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBjaHVyY2glMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzcwMTQ3NTU5fDA&ixlib=rb-4.1.0&q=80&w=1080",
            alt: "Community gathering"
        },
        {
            url: "https://images.unsplash.com/photo-1662151838162-5d5c387765a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjB3b3JzaGlwJTIwc2VydmljZXxlbnwxfHx8fDE3NzAxNDc1NjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
            alt: "Worship service"
        },
        {
            url: "https://images.unsplash.com/photo-1761666507437-9fb5a6ef7b0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjB2b2x1bnRlZXIlMjBoZWxwaW5nfGVufDF8fHx8MTc3MDA1OTc4MHww&ixlib=rb-4.1.0&q=80&w=1080",
            alt: "Community service"
        },
        {
            url: "https://images.unsplash.com/photo-1770097005000-edcd87ec41b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBjb21tdW5pdHklMjBldmVudHxlbnwxfHx8fDE3NzAxNDc1NjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
            alt: "Community event"
        }
    ];

    const officers = [
        { position: "District President", name: "To Be Announced" },
        { position: "Vice President", name: "To Be Announced" },
        { position: "Secretary", name: "To Be Announced" },
        { position: "Treasurer", name: "To Be Announced" }
    ];

    const churches = [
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
            website: "wayman.org",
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
            website: "mtzion-amechurch.org",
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
            website: "mtolivechurch.info",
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


    const events = [
        {
            title: "Monthly District Meeting",
            date: "First Saturday of each month",
            time: "10:00 AM",
            location: "Rotating among district churches"
        },
        {
            title: "Quarterly Fellowship",
            date: "Quarterly",
            time: "3:00 PM",
            location: "To Be Announced"
        }
    ];

    const scholarships = [
        {
            title: "East Conference Lay Youth Scholarship",
            amount: "$1,000",
            deadline: "May 31, 2026",
            description: "Available to high school seniors and college students within the district who demonstrate academic excellence and community service."
        },
        {
            title: "South District Leadership Award",
            amount: "$500",
            deadline: "June 15, 2026",
            description: "Supporting students who have shown exceptional leadership in their church and community activities."
        }
    ];

    const documents = [
        {
            title: "District Meeting Minutes - January 2026",
            date: "January 4, 2026",
            type: "PDF"
        },
        {
            title: "Annual Financial Report 2025",
            date: "December 31, 2025",
            type: "PDF"
        },
        {
            title: "Scholarship Application Form",
            date: "Updated February 2026",
            type: "PDF"
        },
        {
            title: "District Guidelines & Bylaws",
            date: "Updated January 2026",
            type: "PDF"
        },
        {
            title: "Event Planning Request Form",
            date: "January 2026",
            type: "PDF"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Impactful Hero Section - No Carousel */}
            <section className="grid min-h-screen md:min-h-[70vh] w-full overflow-hidden"
                     style={{
                         position: 'relative',
                         height: 'clamp(70vh, 10vw + 60vh, 7x0vh)', /* Responsive height without media queries */
                         backgroundColor: '#1B365D',               /* bg-primary */
                         color: '#ffffff',                         /* text-white */
                         overflow: 'hidden'                        /* overflow-hidden */
                     }}>

                {/* Replaced .hero-stack class with inline grid styles */}
                <div className="grid w-full h-full" style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0
                }}>

                    {/* LAYER 1: The Image */}
                    <div className="w-full h-full" style={{ gridArea: '1 / 1' }}>
                        <ImageWithFallback
                            src={heroImages[0].url}
                            alt="Alachua-Central District Community"
                            className="w-full h-full object-cover object-center opacity-40"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                            }}
                        />
                    </div>

                    {/* LAYER 2: The Gradients */}
                    <div className="relative w-full h-full" style={{ gridArea: '1 / 1' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-[#1B365D]/95 via-[#1B365D]/80 to-[#1B365D]/90"
                             style={{
                                 position: 'absolute',
                                 top: 0,
                                 right: 0,
                                 bottom: 0,
                                 left: 0,
                                 backgroundImage: 'linear-gradient(to bottom right, rgba(27, 54, 93, 0.95), rgba(27, 54, 93, 0.8), rgba(27, 54, 93, 0.9))'
                             }}/>
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#D4AF37]/10 to-transparent"
                             style={{
                                 position: 'absolute',
                                 top: 0,
                                 right: 0,
                                 bottom: 0,
                                 left: 0,
                                 backgroundImage: 'linear-gradient(to top right, transparent, rgba(212, 175, 55, 0.1), transparent)'
                             }}/>
                    </div>

                    {/* LAYER 3: The Content */}
                    <div className="relative z-10 flex items-center justify-center py-20 px-4" style={{
                        gridArea: '1 / 1',
                        position: 'relative',
                        zIndex: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        paddingTop: '5rem',    /* py-20 = 80px */
                        paddingBottom: '5rem',
                        paddingLeft: '1rem',   /* px-4 = 16px */
                        paddingRight: '1rem'
                    }}>
                        <div className="max-w-5xl mx-auto text-center text-white"
                             style={{
                                 maxWidth: '64rem',     /* max-w-5xl */
                                 marginLeft: 'auto',
                                 marginRight: 'auto',
                                 textAlign: 'center',
                                 color: '#ffffff'
                             }}>
                            <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8 shadow-[0_0_15px_rgba(212,175,55,0.5)]"
                                 style={{
                                     width: '6rem',         /* w-24 = 96px */
                                     height: '0.25rem',     /* h-1 = 4px */
                                     backgroundColor: '#D4AF37',
                                     marginLeft: 'auto',
                                     marginRight: 'auto',
                                     marginBottom: '2rem',  /* mb-8 = 32px */
                                     boxShadow: '0 0 15px rgba(212, 175, 55, 0.5)'
                                 }}/>

                            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 font-bold leading-tight"
                                style={{
                                    fontFamily: "'Lora', serif",
                                    fontWeight: 'bold',
                                    lineHeight: 1.2,
                                    marginBottom: '1.5rem',
                                    /* clamp(minimum, preferred, maximum) replaces text-5xl to text-8xl */
                                    fontSize: 'clamp(3rem, 8vw, 6rem)'
                                }}>
                                South <br className="hidden md:block" /> District
                            </h1>

                            <p className="text-xl md:text-3xl mb-8 font-medium text-[#D4AF37]"
                               style={{
                                   fontFamily: "'Lora', serif",
                                   fontStyle: 'italic',
                                   fontWeight: 500,           /* font-medium */
                                   color: '#D4AF37',
                                   marginBottom: '2rem',      /* mb-8 = 32px */
                                   fontSize: 'clamp(1.25rem, 4vw, 1.875rem)' /* text-xl to text-3xl */
                               }}>
                                United in Faith Across Northeast Florida
                            </p>

                            <div className="max-w-2xl mx-auto border-t border-white/20 pt-8"
                                 style={{
                                     maxWidth: '42rem',         /* max-w-2xl */
                                     marginLeft: 'auto',
                                     marginRight: 'auto',
                                     borderTop: '1px solid rgba(255, 255, 255, 0.2)', /* border-white/20 */
                                     paddingTop: '2rem'         /* pt-8 = 32px */
                                 }}>
                                <p className="text-lg md:text-xl uppercase tracking-[0.2em] font-light text-white/80"
                                   style={{
                                       textTransform: 'uppercase',
                                       letterSpacing: '0.2em',
                                       fontWeight: 300,           /* font-light */
                                       color: 'rgba(255, 255, 255, 0.8)', /* text-white/80 */
                                       fontSize: 'clamp(1.125rem, 2vw, 1.25rem)' /* text-lg to text-xl */
                                   }}>
                                    East Conference Lay Organization
                                </p>
                            </div>

                            <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-10 shadow-[0_0_15px_rgba(212,175,55,0.5)]"
                                 style={{
                                     width: '6rem',             /* w-24 = 96px */
                                     height: '0.25rem',         /* h-1 = 4px */
                                     backgroundColor: '#D4AF37',
                                     marginLeft: 'auto',
                                     marginRight: 'auto',
                                     marginTop: '2.5rem',       /* mt-10 = 40px */
                                     boxShadow: '0 0 15px rgba(212, 175, 55, 0.5)'
                                 }}/>
                        </div>
                    </div>

                    <div
                        style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            width: '100%',
                            height: '6px', // Slightly thicker to ensure visibility
                            background: 'linear-gradient(to right, transparent, #D4AF37, transparent)',
                            boxShadow: '0 -5px 15px rgba(212, 175, 55, 0.5)',
                            zIndex: 99, // Higher than everything else
                            pointerEvents: 'none' // Ensures it doesn't block clicks to buttons
                        }}
                    />
                </div>
            </section>


            {/* Counties Served Section */}
            <section className="bg-white border-b py-8" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e5e7eb', padding: '2rem 0' }}>
                <div className="container mx-auto px-4" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
                    <div className="max-w-4xl mx-auto" style={{ maxWidth: '56rem', margin: '0 auto' }}>
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6"
                             style={{
                                 display: 'flex',
                                 flexWrap: 'wrap', // Allows stacking on small screens
                                 alignItems: 'center',
                                 justifyContent: 'space-between',
                                 gap: '1.5rem'
                             }}>
                            <div className="flex items-center gap-3"
                                 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <MapPin className="h-6 w-6 text-primary flex-shrink-0" style={{ height: '1.5rem', width: '1.5rem', color: '#1B365D', flexShrink: 0 }}/>
                                <div>
                                    <h3 className="font-semibold text-gray-900" style={{ fontWeight: 600, color: '#111827', margin: 0 }}>Serving Our Communities</h3>
                                    <p className="text-sm text-gray-600" style={{ fontSize: '0.875rem', color: '#4b5563', margin: 0 }}>South District Coverage</p>
                                </div>
                            </div>
                            <div className="flex-1 max-w-2xl" style={{ flex: 1, maxWidth: '42rem' }}>
                                <div className="flex flex-wrap gap-2 justify-center md:justify-end"
                                     style={{
                                         display: 'flex',
                                         flexWrap: 'wrap',
                                         gap: '0.5rem',
                                         justifyContent: 'center'
                                     }}>
                                    {['Flagler', 'St. Johns', 'Putnam', 'Clay','Dixie','Levy'].map((county) => (
                                        <span
                                            key={county}
                                            className="px-3 py-1 bg-secondary text-primary text-sm rounded-full border border-primary/20"

                                        >
                      {county}
                    </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Welcome Section */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <Card>
                            <CardContent className="pt-6">
                                <h2 className="text-3xl font-semibold mb-4 text-primary text-center">Welcome to South District</h2>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Welcome to the South District of the East Conference Lay Organization! Our district is a thriving community of believers dedicated to spreading God's word and serving our communities with love and compassion.
                                </p>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    We are committed to strengthening the bonds between our member churches, supporting one another in faith, and reaching out to those in need throughout our region. Through fellowship, worship, and service, we strive to be the hands and feet of Christ in our communities.
                                </p>
                                <p className="text-gray-700 leading-relaxed">
                                    We welcome you to join us in our mission and invite you to participate in our various programs, events, and worship services. Together, we can make a lasting difference.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <Card className="border-2 border-dashed border-primary/30 bg-gray-50">
                            <CardContent className="py-12">
                                <h2 className="text-3xl font-semibold text-primary mb-4">
                                    District Information Coming Soon
                                </h2>

                                <p className="text-gray-700 mb-6">
                                    We are currently gathering official leadership details, meeting times,
                                    event information, and district documents.
                                </p>

                                <p className="text-gray-600 mb-8">
                                    If you would like to submit updates, announcements, officer information,
                                    or ministry details, please contact the District President and include
                                    the Conference Communications Team for coordination.
                                </p>

                                <Button variant="outline" disabled>
                                    Content Pending
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/*/!* Officers Section *!/*/}
            {/*<section className="py-12 bg-white">*/}
            {/*    <div className="container mx-auto px-4">*/}
            {/*        <div className="max-w-4xl mx-auto">*/}
            {/*            <div className="text-center mb-8">*/}
            {/*                <Users className="h-12 w-12 mx-auto mb-3 text-primary" />*/}
            {/*                <h2 className="text-3xl font-semibold text-primary">District Officers</h2>*/}
            {/*            </div>*/}
            {/*            <div className="grid md:grid-cols-2 gap-6">*/}
            {/*                {officers.map((officer, index) => (*/}
            {/*                    <Card key={index}>*/}
            {/*                        <CardHeader>*/}
            {/*                            <CardTitle className="text-lg">{officer.position}</CardTitle>*/}
            {/*                        </CardHeader>*/}
            {/*                        <CardContent>*/}
            {/*                            <p className="text-gray-700">{officer.name}</p>*/}
            {/*                        </CardContent>*/}
            {/*                    </Card>*/}
            {/*                ))}*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</section>*/}

            {/*/!* Events & Meeting Times *!/*/}
            {/*<section className="py-12">*/}
            {/*    <div className="container mx-auto px-4">*/}
            {/*        <div className="max-w-4xl mx-auto">*/}
            {/*            <div className="text-center mb-8">*/}
            {/*                <Calendar className="h-12 w-12 mx-auto mb-3 text-primary" />*/}
            {/*                <h2 className="text-3xl font-semibold text-primary">Events & Meeting Times</h2>*/}
            {/*            </div>*/}
            {/*            <div className="grid md:grid-cols-2 gap-6">*/}
            {/*                {events.map((event, index) => (*/}
            {/*                    <Card key={index} className="border-l-4 border-l-primary">*/}
            {/*                        <CardHeader>*/}
            {/*                            <CardTitle>{event.title}</CardTitle>*/}
            {/*                        </CardHeader>*/}
            {/*                        <CardContent>*/}
            {/*                            <div className="space-y-2">*/}
            {/*                                <p className="text-gray-700 flex items-center gap-2">*/}
            {/*                                    <Calendar className="h-4 w-4 text-primary" />*/}
            {/*                                    {event.date}*/}
            {/*                                </p>*/}
            {/*                                <p className="text-gray-700">Time: {event.time}</p>*/}
            {/*                                <p className="text-gray-700 flex items-center gap-2">*/}
            {/*                                    <MapPin className="h-4 w-4 text-primary" />*/}
            {/*                                    {event.location}*/}
            {/*                                </p>*/}
            {/*                            </div>*/}
            {/*                        </CardContent>*/}
            {/*                    </Card>*/}
            {/*                ))}*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</section>*/}

            {/*/!* Community Pictures Carousel *!/*/}
            {/*<section className="py-12 bg-white" style={{ backgroundColor: '#ffffff', padding: '3rem 0' }}>*/}
            {/*    <div className="container mx-auto px-4" style={{ maxWidth: '50rem', margin: '0 auto', padding: '0 1rem' }}>*/}
            {/*        <div className="max-w-4xl mx-auto" style={{ maxWidth: '56rem', margin: '0 auto' }}>*/}
            {/*            <h2 className="text-3xl font-semibold text-center mb-8 text-primary" style={{ fontSize: '1.875rem', fontWeight: 600, textAlign: 'center', marginBottom: '2rem', color: '#1B365D' }}>Our Community in Action</h2>*/}
            {/*            <Carousel className="w-full" opts={{ loop: true }}>*/}
            {/*                <CarouselContent style={{ display: 'flex', marginLeft: '-1rem' }}>*/}
            {/*                    {communityImages.map((image, index) => (*/}
            {/*                        <CarouselItem key={index} style={{ paddingLeft: '1rem' }}>*/}
            {/*                            <div className="rounded-lg overflow-hidden shadow-lg" style={{ borderRadius: '0.5rem', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>*/}
            {/*                                <ImageWithFallback*/}
            {/*                                    src={image.url}*/}
            {/*                                    alt={image.alt}*/}
            {/*                                    className="w-full h-96 object-cover"*/}
            {/*                                    style={{*/}
            {/*                                        width: '100%',*/}
            {/*                                        height: '45rem',         /* Maintains aspect ratio so it doesn't look squashed */}
            {/*                                        objectFit: 'cover',*/}
            {/*                                        imageOrientation: 'from-image'*/}
            {/*                                    }}*/}
            {/*                                />*/}
            {/*                            </div>*/}
            {/*                        </CarouselItem>*/}
            {/*                    ))}*/}
            {/*                </CarouselContent>*/}
            {/*                <CarouselPrevious className="left-4" style={{ left: '1rem' }}/>*/}
            {/*                <CarouselNext className="right-4"  style={{ right: '1rem' }}/>*/}
            {/*            </Carousel>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</section>*/}

            {/*/!* Churches in District *!/*/}
            {/*<section className="py-20 bg-gray-50">*/}
            {/*    <div className="container mx-auto px-4">*/}
            {/*        <div className="max-w-6xl mx-auto">*/}
            {/*            <div className="text-center mb-12">*/}
            {/*                <Church className="h-12 w-12 mx-auto mb-3 text-primary" />*/}
            {/*                <h2 className="text-4xl font-bold text-primary mb-4">Our District Churches</h2>*/}
            {/*                <p className="text-gray-600 max-w-2xl mx-auto">*/}
            {/*                    Find a place of worship near you. Join our community in person or online for fellowship and growth.*/}
            {/*                </p>*/}
            {/*            </div>*/}

            {/*            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">*/}
            {/*                {churches.map((church, index) => (*/}
            {/*                    <Card key={index} className="flex flex-col h-full hover:shadow-xl transition-shadow duration-300 border-t-4 border-t-primary">*/}
            {/*                        <CardHeader className="pb-4">*/}
            {/*                            <CardTitle className="text-xl font-bold leading-tight text-primary">*/}
            {/*                                {church.title}*/}
            {/*                            </CardTitle>*/}
            {/*                            <p className="text-sm font-medium text-gray-500 mt-1">*/}
            {/*                                {church.pastor}*/}
            {/*                            </p>*/}
            {/*                        </CardHeader>*/}

            {/*                        <CardContent className="flex-grow space-y-4">*/}
            {/*                            /!* Location *!/*/}
            {/*                            {church.location && (*/}
            {/*                                <div className="flex items-start gap-3">*/}
            {/*                                    <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />*/}
            {/*                                    <p className="text-sm text-gray-700 leading-snug">*/}
            {/*                                        {church.location}*/}
            {/*                                    </p>*/}
            {/*                                </div>*/}
            {/*                            )}*/}

            {/*                            /!* Service Time *!/*/}
            {/*                            {church.time && (*/}
            {/*                                <div className="flex items-start gap-3 bg-secondary/30 p-3 rounded-md">*/}
            {/*                                    <Calendar className="h-5 w-5 text-primary shrink-0 mt-0.5" />*/}
            {/*                                    <div>*/}
            {/*                                        <p className="text-xs uppercase font-bold text-gray-500 tracking-wider">Service Times</p>*/}
            {/*                                        <p className="text-sm text-gray-800 font-medium">{church.time}</p>*/}
            {/*                                    </div>*/}
            {/*                                </div>*/}
            {/*                            )}*/}

            {/*                            /!* Description/Bible Study *!/*/}
            {/*                            {church.description && (*/}
            {/*                                <div className="pt-2 border-t border-gray-100">*/}
            {/*                                    <p className="text-xs whitespace-pre-wrap text-gray-600 italic">*/}
            {/*                                        {church.description}*/}
            {/*                                    </p>*/}
            {/*                                </div>*/}
            {/*                            )}*/}
            {/*                        </CardContent>*/}

            {/*                        /!* Actions *!/*/}
            {/*                        <div className="p-6 pt-0 mt-auto">*/}
            {/*                            {church.website ? (*/}
            {/*                                <Button*/}
            {/*                                    asChild*/}
            {/*                                    className="w-full bg-primary hover:bg-primary/90"*/}
            {/*                                >*/}
            {/*                                    <a href={church.website} target="_blank" rel="noopener noreferrer">*/}
            {/*                                        Visit Website*/}
            {/*                                    </a>*/}
            {/*                                </Button>*/}
            {/*                            ) : (*/}
            {/*                                <Button variant="outline" className="w-full" disabled>*/}
            {/*                                    Website Coming Soon*/}
            {/*                                </Button>*/}
            {/*                            )}*/}
            {/*                        </div>*/}
            {/*                    </Card>*/}
            {/*                ))}*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</section>*/}

            {/*/!* Scholarships Section *!/*/}
            {/*<section className="py-12 bg-white">*/}
            {/*    <div className="container mx-auto px-4">*/}
            {/*        <div className="max-w-4xl mx-auto">*/}
            {/*            <div className="text-center mb-8">*/}
            {/*                <GraduationCap className="h-12 w-12 mx-auto mb-3 text-primary" />*/}
            {/*                <h2 className="text-3xl font-semibold text-primary">Scholarships</h2>*/}
            {/*                <p className="text-gray-600 mt-2">Investing in the future of our youth through education</p>*/}
            {/*            </div>*/}
            {/*            <div className="grid md:grid-cols-2 gap-6">*/}
            {/*                {scholarships.map((scholarship, index) => (*/}
            {/*                    <Card key={index} className="border-t-4 border-t-primary">*/}
            {/*                        <CardHeader>*/}
            {/*                            <CardTitle>{scholarship.title}</CardTitle>*/}
            {/*                        </CardHeader>*/}
            {/*                        <CardContent>*/}
            {/*                            <div className="space-y-3">*/}
            {/*                                <div className="flex justify-between items-center">*/}
            {/*                                    <span className="text-gray-600">Award Amount:</span>*/}
            {/*                                    <span className="font-semibold text-primary text-lg">{scholarship.amount}</span>*/}
            {/*                                </div>*/}
            {/*                                <div className="flex justify-between items-center">*/}
            {/*                                    <span className="text-gray-600">Deadline:</span>*/}
            {/*                                    <span className="font-semibold text-gray-900">{scholarship.deadline}</span>*/}
            {/*                                </div>*/}
            {/*                                <p className="text-gray-700 text-sm mt-3">{scholarship.description}</p>*/}
            {/*                                <Button className="w-full mt-4">Apply Now</Button>*/}
            {/*                            </div>*/}
            {/*                        </CardContent>*/}
            {/*                    </Card>*/}
            {/*                ))}*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</section>*/}

            {/*/!* Important Documents Section *!/*/}
            {/*<section className="py-12">*/}
            {/*    <div className="container mx-auto px-4">*/}
            {/*        <div className="max-w-4xl mx-auto">*/}
            {/*            <div className="text-center mb-8">*/}
            {/*                <FileText className="h-12 w-12 mx-auto mb-3 text-primary" />*/}
            {/*                <h2 className="text-3xl font-semibold text-primary">Important Documents</h2>*/}
            {/*                <p className="text-gray-600 mt-2">Access forms, reports, and district information</p>*/}
            {/*            </div>*/}
            {/*            <Card>*/}
            {/*                <CardContent className="pt-6">*/}
            {/*                    <div className="space-y-3">*/}
            {/*                        {documents.map((doc, index) => (*/}
            {/*                            <div*/}
            {/*                                key={index}*/}
            {/*                                className="flex items-center justify-between p-4 rounded-lg bg-secondary hover:bg-accent transition-colors cursor-pointer"*/}
            {/*                            >*/}
            {/*                                <div className="flex items-center gap-3">*/}
            {/*                                    <FileText className="h-5 w-5 text-primary flex-shrink-0" />*/}
            {/*                                    <div>*/}
            {/*                                        <h3 className="font-semibold text-gray-900">{doc.title}</h3>*/}
            {/*                                        <p className="text-sm text-gray-600">{doc.date}</p>*/}
            {/*                                    </div>*/}
            {/*                                </div>*/}
            {/*                                <div className="flex items-center gap-2">*/}
            {/*                                    <span className="text-xs bg-primary text-white px-2 py-1 rounded">{doc.type}</span>*/}
            {/*                                    <Download className="h-5 w-5 text-primary" />*/}
            {/*                                </div>*/}
            {/*                            </div>*/}
            {/*                        ))}*/}
            {/*                    </div>*/}
            {/*                </CardContent>*/}
            {/*            </Card>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</section>*/}

            {/*/!* Donate Section *!/*/}
            {/*<section className="py-12 bg-primary text-white">*/}
            {/*    <div className="container mx-auto px-4">*/}
            {/*        <div className="max-w-2xl mx-auto text-center">*/}
            {/*            <Heart className="h-16 w-16 mx-auto mb-4" />*/}
            {/*            <h2 className="text-3xl font-semibold mb-4">Support South District</h2>*/}
            {/*            <p className="text-lg mb-6 opacity-90">*/}
            {/*                Your generous donations help us continue our mission of service, outreach, and community building*/}
            {/*                throughout the South District.*/}
            {/*            </p>*/}
            {/*            <Button size="lg" variant="secondary" className="text-lg px-8">*/}
            {/*                Donate to South District*/}
            {/*            </Button>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</section>*/}
        </div>
    );

}