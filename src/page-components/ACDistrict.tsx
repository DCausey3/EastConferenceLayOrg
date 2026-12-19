'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import {MapPin, Calendar, Users, Church, GraduationCap, Download, FileText, Mail} from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { FlyerModal } from "@/components/FlyerModal";
import {Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious} from "@/components/ui/carousel";
import {Input} from "@/components/ui/input";
import {Textarea} from "@/components/ui/textarea";
import { useState} from "react";
import styles from './Hero.module.css';

export function AlachuaCentral() {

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
            org: 'alachua' // This ensures it goes to alachuacentraldeistrict@gmail.com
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
            url: "/ACLO/ACLOHero.jpg",
            alt: "Community fellowship"
        }
    ];
    const churches = [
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
            website: "",
            description: "Bible Study: Wednesdays at 6:00 PM."
        },
        {
            title: "New Mount Moriah AME, Jacksonville",
            location: "880 Melson Ave, Jacksonville, FL 32254",
            pastor: "Rev. Sha'Reff A. Rashad",
            time: "Sun: 11:00 AM",
            website: "",
            description: "Bible Study: Wednesdays at 7:00 PM."
        },
        {
            title: "New Mount Pisgah AME, Lake City",
            location: "345 NE Washington Street, Lake City, FL 32055",
            pastor: "Rev. Jon A. Ingraham",
            time: "Sun: 10:00 AM",
            website: "",
            description: "Bible Study: Tuesdays at 6:00 PM."
        },
        {
            title: "Mount Olive AME, Gainesville",
            location: "721 SE 8th Street, Gainesville, FL 32601",
            pastor: "Rev. John D. Williams, Sr.",
            time: "Sun: 11:00 AM",
            website: "",
            description: "Bible Study: Wednesdays at 6:00 PM."
        },
        {
            title: "Allen Chapel AME-Swan Street, Jacksonville",
            location: "1529 Swan Street, Jacksonville, FL 32205",
            pastor: "Rev. Dr. Leslie C. Washington",
            time: "Sun: 11:00 AM",
            website: "",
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
            website: "",
            description: "Bible Study: Tuesdays at 6:30 PM."
        },
        {
            title: "AME Church of the Master, Jacksonville",
            location: "5637 Vernon Rd, Jacksonville, FL 32209",
            pastor: "Rev. Lavern D. Glasco",
            time: "Sun: 10:00 AM",
            website: "",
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
            website: "",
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
            website: "",
            description: "Bible Study: Wednesdays at 6:00 PM."
        }
    ];
    const scholarships = [
        {
            title: "Joseph S. Coppock, Jr. Scholarship",
            amount: "Varies",
            deadline: "August 31, 2026",
            description:
                "Established by the Alachua-Central District Lay Organization to support academic excellence among AME students."
        },
        // {
        //     title: "Alachua-Central District Academic Award",
        //     amount: "$500",
        //     deadline: "June 15, 2026",
        //     description: "Supporting students pursuing higher education in ministry, education, or community service fields."
        // }
    ];
    const documents = [
        {
            title: "Joseph S. Coppock Scholarship",
            date: "August 31, 2026",
            type: "PDF",
            file:"/ACLO/Joseph S Coppock Scholarship.pdf"
        },
        {
            title: "ALACHUA-CENTRAL DISTRICT LAY ORGANIZATION Constitution and By-Laws",
            type: "PDF",
            file: "/ACLO/Alachua-Central Lay ConByLaws.pdf"
        },
        // {
        //     title: "Scholarship Application Form",
        //     date: "Updated February 2026",
        //     type: "PDF"
        // },
        // {
        //     title: "District Guidelines & Bylaws",
        //     date: "Updated January 2026",
        //     type: "PDF"
        // },
        // {
        //     title: "Event Planning Request Form",
        //     date: "January 2026",
        //     type: "PDF"
        // }
    ];


    const communityImages = [
            {
                url: "/ACLO/Training1.jpg",
                alt: "Community gathering",
                rotationFix: 'from-image'
            },
        {
            url: "/ACLO/training2.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training3.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training4.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training5.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training6.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training7.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training8.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training9.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training10.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training11.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training12.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training13.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training14.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training15.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },
        {
            url: "/ACLO/training16.jpg",
            alt: "Community gathering",
            rotationFix: 'from-image'
        },


        ];

        const officers = [
            { position: "District President", name: "Sharon Causey", image: "/Leadership/SharonCausey.jpg" , imagePosition: 'center top' },
            { position: "1st Vice President", name: "Juanita Miles-Hamilton",image:'/Leadership/JMH.png'  },
            { position: "Financial Secretary", name: "Nichelle Flannory", image:'/AMELogo.png' },
            { position: "Treasurer", name: "Filicia Fair", image: "/Leadership/FaliciaFair.jpg" },
            { position: "Chaplain", name: "Brenda J. Green" ,image: "/Leadership/BrendaGreen.jpg" },
            { position: "Director of Lay Activities", name: "Delphine Jackson", image: "/Leadership/DelphineJackson.jpg" }
        ];

    const getDaysAway = (dateStr: string): number | null => {
        const commaIndex = dateStr.lastIndexOf(",");
        if (commaIndex === -1) return null;

        const monthDaySegment = dateStr.slice(0, commaIndex).trim();
        const yearSegment = dateStr.slice(commaIndex + 1).trim();
        const firstDay = monthDaySegment.split(/[–-]/)[0].trim();

        const cleanDate = `${firstDay}, ${yearSegment}`;
        const target = new Date(cleanDate);
        if (isNaN(target.getTime())) return null;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const diff = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return diff;
    };

    const events = [

        {
            title: "3rd Annual District Virtual Convention",
            date: "September 26, 2026",
            time: "10:00 AM",
            location: "Virtual — link provided upon registration",
            description: "Theme: \"Renewing the Mind, Body, and Soul\" (Romans 12:2). Presiding: Sharon Causey, District President. Delphine Jackson, Director of Lay Activities.",
            status: "confirmed",
            flyerImage: "/ACLO/acd-virtual-convention.png",
            registrationLink: "https://alachuacentraldistrictlayorgan.regfox.com/alachua-central-district-3rd-convention-virtual"
        }
    ];


    const eventsWithMeta = events
        .map(e => ({ ...e, daysAway: getDaysAway(e.date) }))
        .sort((a, b) => (a.daysAway ?? 9999) - (b.daysAway ?? 9999));

    const nextUpTitle = eventsWithMeta[0]?.title;

    return (
        <div className="min-h-screen bg-gray-50" >
            {/* Impactful Hero Section - No Carousel */}
            <section
                className="relative w-full overflow-hidden bg-[#1B365D]"
                style={{ height: 'clamp(700px, 90vh, 950px)' }}
            >
                {/* LAYER 1: Background with Ken Burns Effect */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/ACLO/ACLOHero.jpg"
                        alt="Alachua-Central District Community"
                        className={`w-full h-full object-cover ${styles.kenburns}`}
                        style={{ opacity: 0.35, filter: 'contrast(1.1) brightness(0.7)' }}
                    />
                </div>

                {/* LAYER 2: Radial fog gradient for depth */}
                <div
                    className="absolute inset-0 z-10 pointer-events-none"
                    style={{
                        background: 'radial-gradient(ellipse 80% 60% at 50% 60%, rgba(13,31,60,0) 20%, rgba(13,31,60,0.75) 100%)',
                    }}
                />

                {/* LAYER 3: Content */}
                <div className="relative z-20 h-full flex flex-col items-center justify-center px-6 text-center">

                    {/* Eyebrow */}
                    <p className={`uppercase text-[#D4AF37] mb-8 ${styles.fadeUp}`}
                       style={{
                           fontFamily: "'Cinzel', serif",
                           fontSize: 'clamp(0.6rem, 1.8vw, 0.85rem)',
                           letterSpacing: '0.45em',
                           animationDelay: '0.3s',
                       }}>
                        East Conference Lay Organization
                    </p>

                    {/* Gold rule with diamond */}
                    <div className={`flex items-center gap-5 w-full max-w-sm mb-8 ${styles.fadeUp}`}
                         style={{ animationDelay: '0.5s' }}>
                        <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.6))' }} />
                        <div className="w-2 h-2 bg-[#D4AF37] rotate-45" />
                        <div className="flex-1 h-px" style={{ background: 'linear-gradient(270deg, transparent, rgba(212,175,55,0.6))' }} />
                    </div>

                    {/* Title */}
                    <h1 className="font-bold leading-none mb-8"
                        style={{
                            fontFamily: "'Lora', serif",
                            fontSize: 'clamp(4rem, 14vw, 6rem)',
                            letterSpacing: '-0.02em',
                        }}>
                        <span className={`block ${styles.emergeFromBg}`} style={{ animationDelay: '0.6s' }}>
                            <span className="text-white">Alachua</span>
                            <span className="text-[#D4AF37]"> - Central</span>
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className={`text-white/80 italic mb-10 ${styles.fadeUp}`}
                       style={{
                           fontFamily: "'Lora', serif",
                           fontSize: 'clamp(0.95rem, 2.5vw, 1.25rem)',
                           animationDelay: '1.4s',
                       }}>
                        Serving with Excellence in Central Florida
                    </p>

                    {/* Tag */}
                    <p className={`uppercase ${styles.fadeUp}`}
                       style={{
                           fontFamily: "'Cinzel', serif",
                           fontSize: 'clamp(0.55rem, 1.4vw, 0.72rem)',
                           letterSpacing: '0.4em',
                           color: 'rgba(212,175,55,0.75)',
                           animationDelay: '1.8s',
                       }}>
                        District Correspondence
                    </p>
                </div>

                {/* LAYER 4: Gold floor */}
                <div className="absolute bottom-0 left-0 w-full h-[3px] z-30"
                     style={{
                         background: 'linear-gradient(90deg, transparent 0%, #D4AF37 40%, #D4AF37 60%, transparent 100%)',
                         boxShadow: '0 -12px 40px rgba(212, 175, 55, 0.45)',
                     }}
                />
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
                                    <p className="text-sm text-gray-600" style={{ fontSize: '0.875rem', color: '#4b5563', margin: 0 }}>Alachua-Central District Coverage</p>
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
                                    {['Alachua', 'Columbia', 'Duval (portion)'].map((county) => (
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
                                    Welcome to the Alachua-Central District
                                </h2>

                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Welcome to the Alachua-Central District of the East Conference Lay Organization of the African Methodist Episcopal Church. We are a devoted body of laypersons committed to supporting the ministry of the Church, strengthening our congregations, and advancing the Kingdom of God through faithful service.
                                </p>

                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Serving the counties of Alachua, Columbia, and portions of Duval, our district stands united in purpose and mission. In the rich tradition of the AME Church, we are dedicated to educating and equipping the laity through the study of God’s Word, understanding of our Church doctrine and discipline, stewardship, evangelism, and active engagement in the life of the Church.
                                </p>

                                <p className="text-gray-700 leading-relaxed mb-4">
                                    We believe that a knowledgeable and spiritually grounded laity strengthens the entire Connection. Through prayer, fellowship, leadership development, and community outreach, we seek to exemplify Christ-centered service and uphold the legacy of our foreparents who labored faithfully before us.
                                </p>

                                <p className="text-gray-700 leading-relaxed">
                                    Whether you are newly joining the Lay Organization or have served faithfully for many years, we greet you in Christian love. We invite you to grow with us, work with us, and continue steadfast in the faith as we press toward the mark for the prize of the high calling of God in Christ Jesus.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            {/* Featured Events — high-visibility, right after hero */}
            <section className="py-16 bg-gradient-to-b from-[#1B365D] to-[#132846]">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                        <p className="uppercase text-[#D4AF37] text-xs tracking-[0.35em] mb-3 font-semibold">
                            Mark Your Calendar
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Lora', serif" }}>
                            Upcoming District Events
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {eventsWithMeta.map((event, index) => {
                            const isNextUp = event.title === nextUpTitle;
                            const daysLabel =
                                event.daysAway === null ? null :
                                    event.daysAway === 0 ? "Today" :
                                        event.daysAway === 1 ? "Tomorrow" :
                                            event.daysAway > 0 ? `${event.daysAway} days away` :
                                                "Past event";

                            return (
                                <Card
                                    key={index}
                                    className={`relative overflow-hidden flex flex-col h-full bg-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
                                        isNextUp ? "ring-2 ring-[#D4AF37] shadow-xl" : "shadow-lg"
                                    }`}
                                >
                                    {isNextUp && (
                                        <div className="absolute top-4 left-4 z-10 bg-[#D4AF37] text-[#1B365D] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-md">
                                            Next Up
                                        </div>
                                    )}

                                    {event.flyerImage && (
                                        <FlyerModal
                                            eventTitle={event.title}
                                            flyers={[{ src: event.flyerImage, alt: `${event.title} flyer` }]}
                                            trigger={
                                                <div className="relative w-full aspect-[4/3] overflow-hidden cursor-pointer group">
                                                    <img
                                                        src={event.flyerImage}
                                                        alt={`${event.title} flyer`}
                                                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-sm font-semibold bg-black/50 px-4 py-2 rounded-full">
                        View Full Flyer
                    </span>
                                                    </div>
                                                </div>
                                            }
                                        />
                                    )}

                                    <CardHeader className="pb-2">
                                        {daysLabel && (
                                            <span className="inline-block w-fit text-[10px] font-bold uppercase tracking-widest text-[#1B365D] bg-[#D4AF37]/20 px-2.5 py-1 rounded-full mb-2">
            {daysLabel}
        </span>
                                        )}
                                        <CardTitle className="text-xl text-[#1B365D] leading-snug">
                                            {event.title}
                                        </CardTitle>
                                    </CardHeader>

                                    <CardContent className="flex-grow space-y-3">
                                        <div className="space-y-2">
                                            <div className="flex items-start gap-3 text-sm font-medium text-gray-800">
                                                <Calendar className="h-4 w-4 mt-0.5 text-[#D4AF37] shrink-0" />
                                                {event.date}
                                            </div>
                                            <div className="flex items-start gap-3 text-sm text-gray-600">
                                                <Users className="h-4 w-4 mt-0.5 text-gray-400 shrink-0" />
                                                {event.time}
                                            </div>
                                            <div className="flex items-start gap-3 text-sm text-gray-600">
                                                <MapPin className="h-4 w-4 mt-0.5 text-gray-400 shrink-0" />
                                                {event.location}
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                                            {event.description}
                                        </p>
                                    </CardContent>

                                    <div className="p-6 pt-0 mt-auto space-y-3">
                                        {event.flyerImage && (
                                            <FlyerModal
                                                eventTitle={event.title}
                                                flyers={[{ src: event.flyerImage, alt: `${event.title} flyer` }]}
                                                trigger={
                                                    <Button variant="outline" className="w-full border-[#1B365D] text-[#1B365D] hover:bg-[#1B365D] hover:text-white transition-colors">
                                                        View Full Flyer
                                                    </Button>
                                                }
                                            />
                                        )}
                                        {event.registrationLink && (
                                            <a href={event.registrationLink} target="_blank" rel="noopener noreferrer">
                                                <Button className="w-full bg-[#D4AF37] text-[#1B365D] hover:bg-[#1B365D] hover:text-white transition-colors">
                                                    Register Now
                                                </Button>
                                            </a>
                                        )}
                                    </div>

                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Officers Section */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-10">
                            <Users className="h-12 w-12 mx-auto mb-3 text-primary" />
                            <h2 className="text-3xl font-semibold text-primary">District Officers</h2>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {officers.map((officer, index) => (
                                <div
                                    key={index}
                                    className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 shadow-md bg-white"
                                >
                                    {/* Portrait image fills top */}
                                    {officer.image ? (
                                        <div className={`w-full aspect-[3/4] overflow-hidden ${officer.image === "/AMELogo.png" ? "bg-white" : "bg-gray-100"}`}>
                                            <img
                                                src={officer.image}
                                                alt={officer.name}
                                                className={`w-full h-full ${officer.image === "/AMELogo.png" ? "object-contain p-4" : "object-cover"}`}
                                                style={{ objectPosition: officer.imagePosition ?? (officer.image === "/AMELogo.png" ? 'center' : 'center top') }}
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-full aspect-[3/4] bg-primary/10 flex items-center justify-center">
                                <span className="text-primary font-semibold text-4xl">
                                    {officer.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                </span>
                                        </div>
                                    )}

                                    {/* Name & title below image */}
                                    <div className="p-4 border-t border-gray-100 bg-white">
                                        <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-1">
                                            {officer.position}
                                        </p>
                                        <p className="text-sm font-semibold text-[#1B365D] leading-snug">
                                            {officer.name}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            {/* Elder's Appreciation Promo */}
{/*            <section className="py-12 bg-white">*/}
{/*                <div className="container mx-auto px-4">*/}
{/*                    <div className="max-w-5xl mx-auto">*/}
{/*                        <Card className="overflow-hidden border-none shadow-xl">*/}
{/*                            <div className="grid md:grid-cols-2">*/}
{/*                                /!* Flyer Image *!/*/}
{/*                                <div className="relative bg-[#1B365D]">*/}
{/*                                    <img*/}
{/*                                        src="/ACLO/EldersAppreciationPhoto.png"*/}
{/*                                        alt="Presiding Elder Tony D. Hansberry and Consultant Kathi S. Hansberry"*/}
{/*                                        className="w-full h-full object-cover"*/}
{/*                                        style={{ minHeight: '360px', objectPosition: 'center' }}*/}
{/*                                    />*/}
{/*                                </div>*/}

{/*                                /!* Details & CTA *!/*/}
{/*                                <div className="p-8 md:p-10 flex flex-col justify-center bg-white">*/}
{/*                                    <p className="uppercase text-[#D4AF37] text-sm tracking-widest font-semibold mb-2">*/}
{/*                                        Special Event*/}
{/*                                    </p>*/}
{/*                                    <h2 className="text-3xl font-bold text-[#1B365D] mb-4">*/}
{/*                                        Elder's Appreciation*/}
{/*                                    </h2>*/}
{/*                                    <p className="text-gray-700 leading-relaxed mb-6">*/}
{/*                                        Join us as we honor our elder of the Alachua-Central District for their*/}
{/*                                        years of faithful service and leadership. Registration includes General*/}
{/*                                        Admission and Sponsorship options.*/}
{/*                                    </p>*/}

{/*                                    <div className="space-y-2 mb-6 text-sm text-gray-600">*/}
{/*                                        <p className="flex items-center gap-2">*/}
{/*                                            <Calendar className="h-4 w-4 text-primary" />*/}
{/*                                            Saturday, August 15, 2026 · 5:00 PM EST*/}
{/*                                        </p>*/}
{/*                                        <p className="flex items-center gap-2">*/}
{/*                                            <MapPin className="h-4 w-4 text-primary" />*/}
{/*                                            SpringHill Missionary Baptist Church, 120 SE Williston Rd, Gainesville, FL 32641*/}
{/*                                        </p>*/}
{/*                                    </div>*/}


{/*                                   <a href="https://alachuacentraldistrictlayorgan.regfox.com/elders-appreciation"*/}
{/*                                    target="_blank"*/}
{/*                                    rel="noopener noreferrer"*/}
{/*                                    >*/}
{/*                                    <Button size="lg" className="w-full md:w-auto px-8">*/}
{/*                                        Register Now*/}
{/*                                    </Button>*/}
{/*                                </a>*/}
{/*                            </div>*/}
{/*                    </div>*/}
{/*                </Card>*/}
{/*        </div>*/}
{/*</div>*/}
{/*</section>*/}


            {/* Community Pictures Carousel */}
            <section className="py-12 bg-white" style={{ backgroundColor: '#ffffff', padding: '3rem 0' }}>
                <div className="container mx-auto px-4" style={{ maxWidth: '50rem', margin: '0 auto', padding: '0 1rem' }}>
                    <div className="max-w-4xl mx-auto" style={{ maxWidth: '56rem', margin: '0 auto' }}>
                        <h2 className="text-3xl font-semibold text-center mb-8 text-primary" style={{ fontSize: '1.875rem', fontWeight: 600, textAlign: 'center', marginBottom: '2rem', color: '#1B365D' }}>Our Community in Action</h2>
                        <Carousel className="w-full" opts={{ loop: true }}>
                            <CarouselContent style={{ display: 'flex', marginLeft: '-1rem' }}>
                                {communityImages.map((image, index) => (
                                    <CarouselItem key={index} style={{ paddingLeft: '1rem' }}>
                                        <div className="rounded-lg overflow-hidden shadow-lg" style={{ borderRadius: '0.5rem', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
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
                            <CarouselPrevious className="left-4" style={{ left: '1rem' }}/>
                            <CarouselNext className="right-4"  style={{ right: '1rem' }}/>
                        </Carousel>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="text-center mb-10">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B8941F] mb-3">
                            Celebrating Faithful Service
                        </p>
                        <h2 className="text-3xl font-semibold text-[#1B365D]">
                            Honoring President Sharon Causey
                        </h2>
                        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                            President Sharon Causey is recognized for her dedicated support to the Conference President and each level she serves.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        <figure className="bg-white rounded-lg overflow-hidden shadow-md">
                            <img
                                src="/AlachuaCentralPresidentReciviengAward.png"
                                alt="Alachua Central President Sharon Causey receiving her award"
                                className="w-full h-96 object-cover object-top"
                                loading="lazy"
                            />
                            <figcaption className="p-4 text-center text-sm font-medium text-gray-700">
                                President Sharon Causey receives her award
                            </figcaption>
                        </figure>
                        <figure className="bg-white rounded-lg overflow-hidden shadow-md">
                            <img
                                src="/AlachuaCentralPresidentAwarded.png"
                                alt="Plaque presented to Sharon Causey for dedicated support to the Conference President and each level she serves"
                                className="w-full h-96 object-contain bg-gray-100 p-4"
                                loading="lazy"
                            />
                            <figcaption className="p-4 text-center text-sm font-medium text-gray-700">
                                The award recognizing her dedicated support
                            </figcaption>
                        </figure>
                    </div>
                </div>
            </section>

            {/* Churches in District */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-12">
                            <Church className="h-12 w-12 mx-auto mb-3 text-primary" />
                            <h2 className="text-4xl font-bold text-primary mb-4">Our District Churches</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Find a place of worship near you. Join our community in person or online for fellowship and growth.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {churches.map((church, index) => (
                                <Card key={index} className="flex flex-col h-full hover:shadow-xl transition-shadow duration-300 border-t-4 border-t-primary">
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
                                                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                                <p className="text-sm text-gray-700 leading-snug">
                                                    {church.location}
                                                </p>
                                            </div>
                                        )}

                                        {/* Service Time */}
                                        {church.time && (
                                            <div className="flex items-start gap-3 bg-secondary/30 p-3 rounded-md">
                                                <Calendar className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                                <div>
                                                    <p className="text-xs uppercase font-bold text-gray-500 tracking-wider">Service Times</p>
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
                            <GraduationCap className="h-12 w-12 mx-auto mb-3 text-primary" />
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
                                                <span className="font-semibold text-primary text-lg">{scholarship.amount}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-600">Deadline:</span>
                                                <span className="font-semibold text-gray-900">{scholarship.deadline}</span>
                                            </div>
                                            <p className="text-gray-700 text-sm mt-3">{scholarship.description}</p>
                                            <a href="/ACLO/Joseph S Coppock Scholarship.pdf" target="_blank" rel="noopener noreferrer">
                                            <Button className="w-full mt-4">Apply Now</Button>
                                                </a>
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
                            <FileText className="h-12 w-12 mx-auto mb-3 text-primary" />
                            <h2 className="text-3xl font-semibold text-primary">Important Documents</h2>
                            <p className="text-gray-600 mt-2">Access forms, reports, and district information</p>
                        </div>
                        <Card>
                            <CardContent className="pt-6">
                                <div className="space-y-3">
                                    {documents.map((doc, index) => (
                                        <a
                                            key={index}
                                            href={doc.file}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-between p-4 rounded-lg bg-secondary hover:bg-accent transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <FileText className="h-5 w-5 text-primary flex-shrink-0" />
                                                <div>
                                                    <h3 className="font-semibold text-gray-900">{doc.title}</h3>
                                                    <p className="text-sm text-gray-600">{doc.date}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
      <span className="text-xs bg-primary text-white px-2 py-1 rounded">
        {doc.type}
      </span>
                                                <Download className="h-5 w-5 text-primary" />
                                            </div>
                                        </a>
                                    ))}

                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            <section>
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                        Get In Touch
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        We'd love to hear from you! Whether you have questions,
                        or need support, we're here to help.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 mb-4" >
                    <div className="lg:col-span-2">
                        <Card className="shadow-lg">
                            <CardHeader>
                                <CardTitle>Contact the Alachua Central District </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form className="space-y-6" onSubmit={handleSubmit}>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                                                First Name
                                            </label>
                                            <Input id="firstName" value={formData.firstName} onChange={handleChange} required />
                                        </div>
                                        <div>
                                            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                                                Last Name
                                            </label>
                                            <Input id="lastName" value={formData.lastName} onChange={handleChange} required />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                            Email
                                        </label>
                                        <Input id="email" type="email" placeholder="your.email@example.com"  value={formData.email} onChange={handleChange} required/>
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                                            Phone
                                        </label>
                                        <Input id="phone" type="tel" placeholder="(555) 123-4567" value={formData.phone} onChange={handleChange} required/>
                                    </div>
                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                                            Subject
                                        </label>
                                        <Input id="subject" placeholder="How can we get invovled?"  value={formData.subject} onChange={handleChange} required/>
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                                            Message
                                        </label>
                                        <Textarea
                                            id="message"
                                            placeholder="Tell us more about how we can help or what you'd like to know..."
                                            rows={6}
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <Button type="submit" size="lg" className="w-full"  disabled={isSubmitting}>
                                        {isSubmitting ? "Sending.." : "Send Message"}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="shadow-lg">
                            <CardHeader>
                                <CardTitle>Contact Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">

                                <div className="flex items-start space-x-3">
                                    <div className="flex items-start gap-4">
                                        <Mail className="h-5 w-5 text-primary mt-1" />

                                        <div>
                                            <h4 className="font-semibold">Email</h4>

                                            <a
                                                href="mailto:info@alachuacentral.eastconferencelay.org"
                                                className="text-gray-600 text-sm hover:text-primary underline"
                                            >
                                                info@alachuacentral.eastconferencelay.org
                                            </a>

                                            <p className="text-gray-600 text-sm">
                                                11th Episcopal District East Conference Lay Organization - AME Church
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/*<Card className="shadow-lg">*/}
                        {/*  <CardHeader>*/}
                        {/*    <CardTitle>Office Hours</CardTitle>*/}
                        {/*  </CardHeader>*/}
                        {/*  <CardContent className="space-y-3">*/}
                        {/*    <div className="flex items-center space-x-3">*/}
                        {/*      <Clock className="h-5 w-5 text-primary" />*/}
                        {/*      <div>*/}
                        {/*        <h4 className="font-semibold">Weekdays</h4>*/}
                        {/*        <p className="text-gray-600 text-sm">9:00 AM - 5:00 PM</p>*/}
                        {/*      </div>*/}
                        {/*    </div>*/}
                        {/*    <div className="flex items-center space-x-3">*/}
                        {/*      <Clock className="h-5 w-5 text-primary" />*/}
                        {/*      <div>*/}
                        {/*        <h4 className="font-semibold">Saturday</h4>*/}
                        {/*        <p className="text-gray-600 text-sm">10:00 AM - 2:00 PM</p>*/}
                        {/*      </div>*/}
                        {/*    </div>*/}
                        {/*    <div className="flex items-center space-x-3">*/}
                        {/*      <Clock className="h-5 w-5 text-primary" />*/}
                        {/*      <div>*/}
                        {/*        <h4 className="font-semibold">Sunday</h4>*/}
                        {/*        <p className="text-gray-600 text-sm">8:00 AM - 12:00 PM</p>*/}
                        {/*      </div>*/}
                        {/*    </div>*/}
                        {/*  </CardContent>*/}
                        {/*</Card>*/}

                        {/*<Card className="shadow-lg bg-primary text-white">*/}
                        {/*  <CardContent className="p-6">*/}
                        {/*    <h3 className="font-semibold mb-2">Emergency Contact</h3>*/}
                        {/*    <p className="text-sm text-blue-100 mb-4">*/}
                        {/*      For urgent pastoral care or emergencies, please call our 24/7 helpline.*/}
                        {/*    </p>*/}
                        {/*    <Button variant="secondary" size="sm" className="w-full">*/}
                        {/*      (555) 911-HELP*/}
                        {/*    </Button>*/}
                        {/*  </CardContent>*/}
                        {/*</Card>*/}
                    </div>
                </div>
            </div>
        </section>

            {/* Donate Section */}
            {/*<section className="py-12 bg-primary text-white">*/}
            {/*    <div className="container mx-auto px-4">*/}
            {/*        <div className="max-w-2xl mx-auto text-center">*/}
            {/*            <Heart className="h-16 w-16 mx-auto mb-4" />*/}
            {/*            <h2 className="text-3xl font-semibold mb-4">Support Alachua-Central District</h2>*/}
            {/*            <p className="text-lg mb-6 opacity-90">*/}
            {/*                Your generous donations help us continue our mission of service, outreach, and community building*/}
            {/*                throughout the Alachua-Central District.*/}
            {/*            </p>*/}
            {/*            <Button size="lg" variant="secondary" className="text-lg px-8">*/}
            {/*                Donate to Alachua-Central District*/}
            {/*            </Button>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</section>*/}
        </div>
    );
}