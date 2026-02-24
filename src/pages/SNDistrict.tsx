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

export function SuwanneeNorthDistrict() {
    useEffect(() => {
        document.title = "Suwannee-North District | East Conference Lay";
    }, []);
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
            title: "Greater Grant Memorial AME, Jacksonville",
            time: "",
            location: "5533 Gilchrist Rd, Jacksonville, FL 32219",
            pastor:"",
            website: "",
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
        {title: "Ebenezer AME, Live Oak", time: "", location: "", description: ""},
        {title: "Roberts Mount Pisgah AME, Atlantic Beach", time: "", location: "", description: ""},
        {title: "Mount Olive AME, Jacksonville", time: "", location: "", description: ""},
        {title: "Bethlehem AME, McAlpin", time: "", location: "", description: ""},
        {title: "Macedonia AME, Fernandina Beach", time: "", location: "", description: ""},
        {title: "Mount Pisgah AME, Starke", time: "", location: "", description: ""},
        {title: "New Bethel AME, Jasper", time: "", location: "", description: ""},
        {title: "Bethel AME, Jennings", time: "", location: "", description: ""},
        {title: "New Bethel AME, White Springs", time: "", location: "", description: ""},
        {title: "Union Community AME, Jacksonville", time: "", location: "", description: ""},
        {title: "New Bethel AME, Callahan", time: "", location: "", description: ""},
        {title: "New Bethel AME, Jacksonville", time: "", location: "", description: ""},
        {title: "Allen Chapel AME, Live Oak", time: "", location: "", description: ""},
        {title: "Prince Chapel AME, Fernandina Beach", time: "", location: "", description: ""},
        {title: "Greater Allen Chapel AME, Starke", time: "", location: "", description: ""},
        {title: "Mount Zion Olive AME, Live Oak", time: "", location: "", description: ""},
        {title: "Mount Pleasant AME, Jasper", time: "", location: "", description: ""},
        {title: "Saint James AME, Live Oak", time: "", location: "", description: ""},
        {title: "Saint James AME, Lake Butler", time: "", location: "", description: ""},
        {title: "Fort Union AME, Live Oak", time: "", location: "", description: ""},
        {title: "Collins Chapel AME, Baldwin", time: "", location: "", description: ""}
    ];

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
            title: "Suwannee-North District Community Service Award",
            amount: "$500",
            deadline: "June 15, 2026",
            description: "Recognizing outstanding students who have demonstrated commitment to serving their community and church."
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
                                {communityImages.map((image, index) => (
                                    <CarouselItem key={index} style={{paddingLeft: '1rem'}}>
                                        <div className="rounded-lg overflow-hidden shadow-lg" style={{
                                            borderRadius: '0.5rem',
                                            overflow: 'hidden',
                                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                                        }}>
                                            <ImageWithFallback
                                                src={image.url}
                                                alt={image.alt}
                                                className="w-full h-96 object-cover"
                                                style={{
                                                    width: '100%',
                                                    height: '45rem',         /* Maintains aspect ratio so it doesn't look squashed */
                                                    objectFit: 'cover',
                                                    imageOrientation: 'from-image'
                                                }}
                                            />
                                        </div>
                                    </CarouselItem>
                                ))}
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
                                        {church.time && (
                                            <div className="flex items-start gap-3 bg-secondary/30 p-3 rounded-md">
                                                <Calendar className="h-5 w-5 text-primary shrink-0 mt-0.5"/>
                                                <div>
                                                    <p className="text-xs uppercase font-bold text-gray-500 tracking-wider">Service
                                                        Times</p>
                                                    <p className="text-sm text-gray-800 font-medium">{church.time}</p>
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
                            {scholarships.map((scholarship, index) => (
                                <Card key={index} className="border-t-4 border-t-primary">
                                    <CardHeader>
                                        <CardTitle>{scholarship.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-600">Award Amount:</span>
                                                <span
                                                    className="font-semibold text-primary text-lg">{scholarship.amount}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-600">Deadline:</span>
                                                <span
                                                    className="font-semibold text-gray-900">{scholarship.deadline}</span>
                                            </div>
                                            <p className="text-gray-700 text-sm mt-3">{scholarship.description}</p>
                                            <Button className="w-full mt-4">Apply Now</Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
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
                        <Card>
                            <CardContent className="pt-6">
                                <div className="space-y-3">
                                    {documents.map((doc, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between p-4 rounded-lg bg-secondary hover:bg-accent transition-colors cursor-pointer"
                                        >
                                            <div className="flex items-center gap-3">
                                                <FileText className="h-5 w-5 text-primary flex-shrink-0"/>
                                                <div>
                                                    <h3 className="font-semibold text-gray-900">{doc.title}</h3>
                                                    <p className="text-sm text-gray-600">{doc.date}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className="text-xs bg-primary text-white px-2 py-1 rounded">{doc.type}</span>
                                                <Download className="h-5 w-5 text-primary"/>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Donate Section */}
            <section className="py-12 bg-primary text-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto text-center">
                        <Heart className="h-16 w-16 mx-auto mb-4"/>
                        <h2 className="text-3xl font-semibold mb-4">Support Suwannee North District</h2>
                        <p className="text-lg mb-6 opacity-90">
                            Your generous donations help us continue our mission of service, outreach, and community
                            building
                            throughout the Suwannee North District.
                        </p>
                        <Button size="lg" variant="secondary" className="text-lg px-8">
                            Donate to Suwannee North District
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}