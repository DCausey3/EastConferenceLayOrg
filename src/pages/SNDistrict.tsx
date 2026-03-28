import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {MapPin, Calendar, Users, Church, Heart, GraduationCap, FileText, Download, Mail} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "../components/ui/carousel";
import {useEffect, useState} from "react";
import {Input} from "../components/ui/input";
import {Textarea} from "../components/ui/textarea";

export function SuwanneeNorthDistrict() {
    useEffect(() => {
        document.title = "Suwannee-North District | East Conference Lay";
    }, []);
    const [isSubmitting, setIsSubmitting] = useState(false);
    // 1. Create the state for the form
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });

    // 2. Handle input changes
    const handleChange = (e: { target: { id: any; value: any; }; }) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    // 3. Update your submit function to use the state
    const handleSubmit = async (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        const payload = {
            ...formData,
            org: 'suwannee' // This ensures it goes to alachuacentraldeistrict@gmail.com
        };

        try {
            const response = await fetch('https://be66w66vol.execute-api.us-east-2.amazonaws.com/prod/handle', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
            if (response.ok) {
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    subject: '',
                    message: '',
                });
                alert("Message sent successfully!");
            }
        } catch (error) {
            console.error("Error sending email", error);
            alert("There was an error sending your message. Please try again.");
        } finally {
            setIsSubmitting(false); // Stop loading state regardless of outcome
        }
    };
    const heroImages = [
        {
            url:"/SuwanneeNorth/SuwanneeNorthHero.jpg",
            alt: "Meeting in church"
        },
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
        {position: "District President", name: "Rhoshonda L. Herring"},
        {position: "1st Vice President", name: "Gertie Johnson"},
        {position: "2nd Vice President", name: "Laura Hamilton"},
        {position: "3rd Vice President", name: "Bonnie Ward"},
        {position: "Treasurer", name: "Robyne L. Edwards"},
        {position: "Financial Secretary", name: "Gerald DeLoach"},
        {position: "Director of Lay Activities", name: "Carolyn Y. Floyd"},
        {position: "Director of Public Relations", name: "Carla F. Blalock"},
        {position: "Young Adult Representative", name: "Garian Cason"}
    ];

    const churches = [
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
    const zoomDetails = {
        link: "https://us02web.zoom.us/j/82935529877?pwd=90QyulRqjnUKSEjxFfmkcWLzm4byJC.1",
        meetingId: "829 3552 9877",
        passcode: "701922"
    };
    const events = [
        {
            title: "Next Meeting",
            date: "Thursday, March 19, 2026",
            time: "7:00 PM",
            location: "Virtual"
        },
        {
            title: "Election Date",
            date: "Tuesday, April 7, 2026",
            time: "7:30 PM",
            location: "Virtual"
        },
    ];

    const scholarships: any[] = [
    ];

    const documents: any[] = [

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
                    <div className="w-full h-full" style={{gridArea: '1 / 1'}}>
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
                    <div className="relative w-full h-full" style={{gridArea: '1 / 1'}}>
                        <div
                            className="absolute inset-0 bg-gradient-to-br from-[#1B365D]/95 via-[#1B365D]/80 to-[#1B365D]/90"
                            style={{
                                position: 'absolute',
                                top: 0,
                                right: 0,
                                bottom: 0,
                                left: 0,
                                backgroundImage: 'linear-gradient(to bottom right, rgba(27, 54, 93, 0.95), rgba(27, 54, 93, 0.8), rgba(27, 54, 93, 0.9))'
                            }}/>
                        <div
                            className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#D4AF37]/10 to-transparent"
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
                                Suwannee-North <br className="hidden md:block"/> District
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
                                Serving with Excellence in North Central Florida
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

                    {/* LAYER 4: The Bottom Border */}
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
            <section className="bg-white border-b py-8"
                     style={{backgroundColor: '#ffffff', borderBottom: '1px solid #e5e7eb', padding: '2rem 0'}}>
                <div className="container mx-auto px-4"
                     style={{maxWidth: '1200px', margin: '0 auto', padding: '0 1rem'}}>
                    <div className="max-w-4xl mx-auto" style={{maxWidth: '56rem', margin: '0 auto'}}>
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6"
                             style={{
                                 display: 'flex',
                                 flexWrap: 'wrap', // Allows stacking on small screens
                                 alignItems: 'center',
                                 justifyContent: 'space-between',
                                 gap: '1.5rem'
                             }}>
                            <div className="flex items-center gap-3"
                                 style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                                <MapPin className="h-6 w-6 text-primary flex-shrink-0"
                                        style={{height: '1.5rem', width: '1.5rem', color: '#1B365D', flexShrink: 0}}/>
                                <div>
                                    <h3 className="font-semibold text-gray-900"
                                        style={{fontWeight: 600, color: '#111827', margin: 0}}>Serving Our
                                        Communities</h3>
                                    <p className="text-sm text-gray-600"
                                       style={{fontSize: '0.875rem', color: '#4b5563', margin: 0}}>Suwannee-North District Coverage
                                    </p>
                                </div>
                            </div>
                            <div className="flex-1 max-w-2xl" style={{flex: 1, maxWidth: '42rem'}}>
                                <div className="flex flex-wrap gap-2 justify-center md:justify-end"
                                     style={{
                                         display: 'flex',
                                         flexWrap: 'wrap',
                                         gap: '0.5rem',
                                         justifyContent: 'center'
                                     }}>
                                    {['Suwannee', 'Duval(portion)', 'Bradford', 'Hamilton','Nassau','Union'].map((county) => (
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
                                <h2 className="text-3xl font-semibold mb-4 text-primary text-center">
                                    Welcome to the Suwannee-North District
                                </h2>

                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Welcome to the Suwannee-North District of the East Conference Lay Organization of the African Methodist Episcopal Church. We are a body of committed laypersons called to support the ministry of the Church, uphold its doctrine and discipline, and labor faithfully in the vineyard of our Lord.
                                </p>

                                <p className="text-gray-700 leading-relaxed mb-4">
                                    In the proud tradition of the AME Church, we are dedicated to educating, training, and empowering the laity for effective Christian service. Through study of the Word of God, understanding of our Church polity, stewardship, evangelism, and active participation in the life of the Church, we seek to strengthen both our local congregations and the connectional body.
                                </p>

                                <p className="text-gray-700 leading-relaxed mb-4">
                                    We believe that an informed and spiritually grounded laity is essential to the growth, unity, and mission of the Church. Through prayer, fellowship, and service, we strive to exemplify Christ-like leadership and to advance the Kingdom of God throughout our district and beyond.
                                </p>

                                <p className="text-gray-700 leading-relaxed">
                                    Whether you are newly joining the Lay Organization or have labored faithfully for many years, we greet you with Christian love. We invite you to grow with us, serve with us, and stand united as we continue to carry out the great commission entrusted to the Church.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Officers Section */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-8">
                            <Users className="h-12 w-12 mx-auto mb-3 text-primary"/>
                            <h2 className="text-3xl font-semibold text-primary">District Officers</h2>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            {officers.map((officer, index) => (
                                <Card key={index}>
                                    <CardHeader>
                                        <CardTitle className="text-lg">{officer.position}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-gray-700">{officer.name}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Events & Meeting Times */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-8">
                            <Calendar className="h-12 w-12 mx-auto mb-3 text-primary"/>
                            <h2 className="text-3xl font-semibold text-primary">Events & Meeting Times</h2>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            {events.map((event, index) => (
                                <Card key={index} className="border-l-4 border-l-primary">
                                    <CardHeader>
                                        <CardTitle>{event.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-2">
                                            <p className="text-gray-700 flex items-center gap-2">
                                                <Calendar className="h-4 w-4 text-primary"/>
                                                {event.date}
                                            </p>
                                            <p className="text-gray-700">Time: {event.time}</p>
                                            <p className="text-gray-700 flex items-center gap-2">
                                                <MapPin className="h-4 w-4 text-primary"/>
                                                {event.location}
                                            </p>
                                            <div className="pt-2 text-sm text-slate-600">
                                                <p className="flex justify-between border-b py-2">
                                                    <span className="font-medium text-slate-500">Meeting ID:</span>
                                                    <span className="font-mono">{zoomDetails.meetingId}</span>
                                                </p>
                                                <p className="flex justify-between py-2">
                                                    <span className="font-medium text-slate-500">Passcode:</span>
                                                    <span className="font-mono">{zoomDetails.passcode}</span>
                                                </p>
                                            </div>
                                        </div>

                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Community Pictures Carousel */}
            <section className="py-12 bg-white" style={{backgroundColor: '#ffffff', padding: '3rem 0'}}>
                <div className="container mx-auto px-4"
                     style={{maxWidth: '50rem', margin: '0 auto', padding: '0 1rem'}}>
                    <div className="max-w-4xl mx-auto" style={{maxWidth: '56rem', margin: '0 auto'}}>
                        <h2 className="text-3xl font-semibold text-center mb-8 text-primary" style={{
                            fontSize: '1.875rem',
                            fontWeight: 600,
                            textAlign: 'center',
                            marginBottom: '2rem',
                            color: '#1B365D'
                        }}>Our Community in Action</h2>
                        <Carousel className="w-full" opts={{loop: true}}>
                            <CarouselContent style={{display: 'flex', marginLeft: '-1rem'}}>
                                <CarouselItem>
                                    <div className="h-[45rem] flex flex-col items-center justify-center bg-primary text-white rounded-lg">
                                        <h3 className="text-3xl font-semibold mb-4">
                                            Share Your District Moments
                                        </h3>
                                        <p className="mb-6 text-center max-w-md opacity-90">
                                            Help us showcase Suwannee North’s worship, outreach, and fellowship.
                                            Submit your photos to be featured here.
                                        </p>
                                        <Button variant="secondary">
                                            Submit Photos
                                        </Button>
                                    </div>
                                </CarouselItem>

                            </CarouselContent>
                            <CarouselPrevious className="left-4" style={{left: '1rem'}}/>
                            <CarouselNext className="right-4" style={{right: '1rem'}}/>
                        </Carousel>
                    </div>
                </div>
            </section>

            {/* Churches in District */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-12">
                            <Church className="h-12 w-12 mx-auto mb-3 text-primary"/>
                            <h2 className="text-4xl font-bold text-primary mb-4">Our District Churches</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Find a place of worship near you. Join our community in person or online for fellowship
                                and growth.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {churches.map((church, index) => (
                                <Card key={index}
                                      className="flex flex-col h-full hover:shadow-xl transition-shadow duration-300 border-t-4 border-t-primary">
                                    <CardHeader className="pb-4">
                                        <CardTitle className="text-xl font-bold leading-tight text-primary">
                                            {church.title}
                                        </CardTitle>
                                        <p className="text-sm font-medium text-gray-500 mt-1">
                                            {church.pastor}
                                        </p>
                                    </CardHeader>

                                    <CardContent className="flex-grow space-y-4">
                                        {/* Location */}
                                        {church.location && (
                                            <div className="flex items-start gap-3">
                                                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5"/>
                                                <p className="text-sm text-gray-700 leading-snug">
                                                    {church.location}
                                                </p>
                                            </div>
                                        )}

                                        {/* Service Time */}
                                        {church.serviceTime && (
                                            <div className="flex items-start gap-3 bg-secondary/30 p-3 rounded-md">
                                                <Calendar className="h-5 w-5 text-primary shrink-0 mt-0.5"/>
                                                <div>
                                                    <p className="text-xs uppercase font-bold text-gray-500 tracking-wider">Service
                                                        Times</p>
                                                    <p className="text-sm text-gray-800 font-medium">{church.serviceTime}</p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Description/Bible Study */}
                                        {church.description && (
                                            <div className="pt-2 border-t border-gray-100">
                                                <p className="text-xs whitespace-pre-wrap text-gray-600 italic">
                                                    {church.description}
                                                </p>
                                            </div>
                                        )}
                                    </CardContent>

                                    {/* Actions */}
                                    <div className="p-6 pt-0 mt-auto">
                                        {church.website ? (
                                            <Button
                                                asChild
                                                className="w-full bg-primary hover:bg-primary/90"
                                            >
                                                <a href={church.website} target="_blank" rel="noopener noreferrer">
                                                    Visit Website
                                                </a>
                                            </Button>
                                        ) : (
                                            <Button variant="outline" className="w-full" disabled>
                                                Website Coming Soon
                                            </Button>
                                        )}
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Scholarships Section */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-8">
                            <GraduationCap className="h-12 w-12 mx-auto mb-3 text-primary"/>
                            <h2 className="text-3xl font-semibold text-primary">Scholarships</h2>
                            <p className="text-gray-600 mt-2">Investing in the future of our youth through education</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            {scholarships.length > 0 ? (
                                <div className="grid md:grid-cols-2 gap-6">
                                    {scholarships.map((scholarship, index) => (
                                        <Card key={index} className="border-t-4 border-t-primary">
                                            <CardHeader>
                                                <CardTitle>{scholarship.title}</CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="space-y-3">
                                                    <div className="flex justify-between">
                                                        <span className="text-gray-600">Award Amount:</span>
                                                        <span className="font-semibold text-primary">{scholarship.amount}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-gray-600">Deadline:</span>
                                                        <span className="font-semibold">{scholarship.deadline}</span>
                                                    </div>
                                                    <p className="text-gray-700 text-sm">{scholarship.description}</p>
                                                    <Button className="w-full mt-4">Apply Now</Button>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex justify-center">
                                <Card className="border border-dashed">
                                    <CardContent className="py-10 text-center space-y-4">
                                        <GraduationCap className="h-10 w-10 mx-auto text-primary opacity-60" />
                                        <h3 className="text-xl font-semibold text-gray-800">
                                            Scholarship Information Coming Soon
                                        </h3>
                                        <p className="text-gray-600 max-w-md mx-auto">
                                            Scholarship details for this district are currently being finalized.
                                            If you are a district officer or committee member, you may submit
                                            scholarship information for review and approval.
                                        </p>
                                        <Button variant="outline">
                                            Submit Scholarship Information
                                        </Button>
                                    </CardContent>
                                </Card>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Important Documents Section */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-8">
                            <FileText className="h-12 w-12 mx-auto mb-3 text-primary"/>
                            <h2 className="text-3xl font-semibold text-primary">Important Documents</h2>
                            <p className="text-gray-600 mt-2">Access forms, reports, and district information</p>
                        </div>
                        {documents.length > 0 ? (
                            <div className="space-y-3">
                                {documents.map((doc, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between p-4 rounded-lg bg-secondary hover:bg-accent transition-colors"
                                    >
                                        <div className="flex items-center gap-3">
                                            <FileText className="h-5 w-5 text-primary" />
                                            <div>
                                                <h3 className="font-semibold">{doc.title}</h3>
                                                <p className="text-sm text-gray-600">{doc.date}</p>
                                            </div>
                                        </div>
                                        <span className="text-xs bg-primary text-white px-2 py-1 rounded">
          {doc.type}
        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <Card className="border border-dashed">
                                <CardContent className="py-10 text-center space-y-4">
                                    <FileText className="h-10 w-10 mx-auto text-primary opacity-60" />
                                    <h3 className="text-xl font-semibold text-gray-800">
                                        Documents Coming Soon
                                    </h3>
                                    <p className="text-gray-600 max-w-md mx-auto">
                                        District documents such as meeting minutes, reports, and forms
                                        will be added soon. District leadership may submit documents
                                        for review and publication.
                                    </p>
                                    <Button variant="outline">
                                        Submit a Document
                                    </Button>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </section>


                <div className="grid lg:grid-cols-3 gap-8 mb-4">
                    {/* Form Column */}
                    <div className="lg:col-span-2">
                        <Card className="shadow-lg border-t-4 ">
                            <CardHeader>
                                <CardTitle className="text-2xl font-bold text-[#1B365D]">
                                    Contact the Suwannee-North District
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form className="space-y-6" onSubmit={handleSubmit}>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                                                First Name
                                            </label>
                                            <Input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />
                                        </div>
                                        <div>
                                            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                                                Last Name
                                            </label>
                                            <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                            Email Address
                                        </label>
                                        <Input id="email" name="email" type="email" placeholder="your.email@example.com" value={formData.email} onChange={handleChange} required/>
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                                            Phone Number
                                        </label>
                                        <Input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" value={formData.phone} onChange={handleChange} required/>
                                    </div>
                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                                            Subject
                                        </label>
                                        <Input id="subject" name="subject" placeholder="How can we get involved?" value={formData.subject} onChange={handleChange} required/>
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                                            Message
                                        </label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            placeholder="Tell us more about how we can help or what you'd like to know..."
                                            rows={6}
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                                        {isSubmitting ? "Sending..." : "Send Message"}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar Info */}
                    <div className="space-y-6">
                        <Card className="shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-[#1B365D]">Contact Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <Mail className="h-5 w-5 mt-1 shrink-0" />
                                    <div>
                                        <h4 className="font-semibold ">Email</h4>
                                        {/* Note: Update this to the specific Suwannee-North email if different */}
                                        <a
                                            href="mailto:suwanneenorthdistrictlay@gmail.com"
                                            className="text-gray-600 text-sm hover:text-primary underline"
                                        >
                                            suwanneenorthdistrictlay@gmail.com
                                        </a>
                                        <p className="text-gray-500 text-xs leading-relaxed">
                                            Suwannee-North District<br />
                                            East Conference Lay Organization<br />
                                            11th Episcopal District, AME Church
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>


            {/*/!* Donate Section *!/*/}
            {/*<section className="py-12 bg-primary text-white">*/}
            {/*    <div className="container mx-auto px-4">*/}
            {/*        <div className="max-w-2xl mx-auto text-center">*/}
            {/*            <Heart className="h-16 w-16 mx-auto mb-4"/>*/}
            {/*            <h2 className="text-3xl font-semibold mb-4">Support Suwannee North District</h2>*/}
            {/*            <p className="text-lg mb-6 opacity-90">*/}
            {/*                Your generous donations help us continue our mission of service, outreach, and community*/}
            {/*                building*/}
            {/*                throughout the Suwannee North District.*/}
            {/*            </p>*/}
            {/*            <Button size="lg" variant="secondary" className="text-lg px-8">*/}
            {/*                Donate to Suwannee North District*/}
            {/*            </Button>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</section>*/}
        </div>
    );
}