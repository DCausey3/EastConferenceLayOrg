import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { MapPin, Church, Users, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {Link} from "react-router-dom";
import '../index.css'




export function DistrictsLanding() {
    const districts = [
        {
            id: "alachua-central",
            name: "Alachua-Central District",
            description: "Serving the heart of Central Florida with faith and dedication. Our district encompasses diverse communities committed to spiritual growth and community service.",
            coverage: ['Alachua', 'Columbia', 'Duval (portion)', 'Gilchrist', 'Lake City', 'Ocala', 'Archer'],
            churches: 5,
            image: "https://images.unsplash.com/photo-1644665680841-53ceab28d0bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcGVvcGxlJTIwY2h1cmNoJTIwZmVsbG93c2hpcHxlbnwxfHx8fDE3NzA1NzQ5MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
        },
        {
            id: "south",
            name: "South District",
            description: "United in faith across Northeast Florida. From Jacksonville to St. Augustine, we serve our communities with unwavering commitment to excellence and spiritual leadership.",
            coverage: ['Duval (Jacksonville)', 'St. Johns', 'Clay', 'Nassau', 'Flagler', 'Putnam'],
            churches: 6,
            image: "https://images.unsplash.com/photo-1673062187663-26bf343b1a79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwQW1lcmljYW4lMjB3b3JzaGlwJTIwc2VydmljZXxlbnwxfHx8fDE3NzA1NzQ5MTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
        },
        {
            id: "suwannee-north",
            name: "Suwannee-North District",
            description: "Building strong communities through faith in North Florida. We bring together rural and urban congregations in a shared mission of service and spiritual enrichment.",
            coverage: ['Suwannee', 'Hamilton', 'Lafayette', 'Baker', 'Bradford', 'Levy', 'Union', 'Dixie'],
            churches: 4,
image:"https://images.unsplash.com/photo-1729089049887-389a46c99546?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBwcmF5ZXIlMjBoYW5kcyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc3MDU3NDkxOHww&ixlib=rb-4.1.0&q=80&w=1080"        }
    ];

    return (
        <div className="min-h-screen">
            {/* Split-Screen Hero */}
            <section
                className="relative h-screen flex flex-col md:flex-row"
                style={{
                    minHeight: "100vh"
                }}
            >
                {/* Left Side - Navy with Heading */}
                <div
                    className="w-full md:w-1/2 flex items-center justify-center px-8 md:px-16 py-16 md:py-0"
                    style={{
                        backgroundColor: "#1B365D"
                    }}
                >
                    <div className="max-w-xl">
                        <h1
                            className="text-white text-5xl md:text-6xl lg:text-7xl leading-tight mb-6"
                            style={{
                                fontFamily: "'Lora', serif",
                                fontWeight: 700,
                                /* clamp makes the font size responsive: min 2.5rem, max 4.5rem */
                                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                                /* text-shadow is the "secret sauce" for readability over images */
                                textShadow: '0 2px 10px rgba(0,0,0,0.3)'
                            }}
                        >
                            Equipping for Excellence, Serving in Faith.
                        </h1>
                        <p
                            className="text-white/90 text-lg md:text-xl mb-8"
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                color: 'rgba(255, 255, 255, 0.95)',
                                fontSize: 'clamp(1.1rem, 2vw, 1.25rem)',
                                lineHeight: '1.6',
                                maxWidth: '90%', // Prevents text from stretching too far wide
                                textShadow: '0 1px 5px rgba(0,0,0,0.2)'
                            }}
                        >
                            Discover the three districts of the East Conference Lay Organization, united in mission across 17 counties in North and Northeast Florida.
                        </p>
                        <div className="flex gap-4">
                            <Button
                                size="lg"
                                className="text-base shadow-lg border-0"
                                onClick={() => {
                                    document.getElementById('districts-section')?.scrollIntoView({
                                        behavior: 'smooth'
                                    });
                                }}
                                style={{
                                    backgroundColor: "#D4AF37",
                                    color: "#1B365D",
                                    fontFamily: "'Inter', sans-serif",
                                    fontWeight: 600,
                                    padding: '0 2rem',          /* Generous horizontal padding */
                                    height: '3.5rem',           /* Tall, modern height */
                                    borderRadius: '0.5rem',
                                    transition: 'all 0.3s ease', /* Smooth color and shadow change */
                                    cursor: 'pointer'
                                }}
                                onMouseOver={e => {
                                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#B8941F";
                                }}
                                onMouseOut={e => {
                                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#D4AF37";
                                }}
                            >
                                Explore Districts
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Right Side - Church Interior with Gold Overlay */}
                <div className="w-full md:w-1/2 relative overflow-hidden h-[50vh] md:h-full">
                    <ImageWithFallback
                        src="https://images.unsplash.com/photo-1763410723546-db98ef034af5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBpbnRlcmlvciUyMHNhbmN0dWFyeSUyMGxpZ2h0fGVufDF8fHx8MTc3MDU5MzczM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt="Church sanctuary interior"
                        className="w-full h-full object-cover"
                    />
                    {/* Soft glowing gold overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 via-transparent to-[#1B365D]/30 mix-blend-soft-light"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/40 via-transparent to-transparent"></div>
                </div>
            </section>

            {/* Introduction Section */}
            <section className="py-20 bg-white" style={{ scrollMarginTop: '80px' }}>
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl md:text-5xl mb-6 text-[#1B365D]" style={{
                            fontFamily: "'Lora', serif",
                            fontWeight: 700
                        }}>
                            Our Districts
                        </h2>

                        <p className="text-lg text-gray-700 leading-relaxed" style={{
                            fontFamily: "'Inter', sans-serif",
                            maxWidth: '800px',
                            margin: '0 auto'
                        }}>
                            The East Conference Lay Organization is organized into three dynamic districts, each serving unique communities
                            across North and Northeast Florida. Together, we span 17 counties, bringing the message of faith, service,
                            and excellence to every corner of our region.
                        </p>
                    </div>
                </div>
            </section>

            {/* Districts Grid */}
            <section className="py-20 bg-gray-50" id="districts-section" style={{ scrollMarginTop: '80px' }}>
                <div className="container mx-auto px-4">
                    <div className="max-w-7xl mx-auto space-y-16 lg:space-y-24">
                        {districts.map((district, index) => (
                            <div
                                key={district.id}
                                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12 items-center`}
                            >
                                {/* Image */}
                                <div className="w-full lg:w-1/2">
                                    <div className="relative rounded-2xl overflow-hidden shadow-2xl group ring-1 ring-gray-200">
                                        <ImageWithFallback
                                            src={district.image}
                                            alt={district.name}
                                            className="w-full h-[300px] md:h-[400px] lg:h-[450px] object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                        />
                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/80 via-[#1B365D]/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"></div>

                                        {/* Badge */}
                                        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-1 transition-transform duration-300 group-hover:translate-y-0">
                                            <div className="flex items-center gap-3 text-white">
                                                <div className="p-2 bg-[#D4AF37] rounded-lg shadow-inner">
                                                    <Church className="h-5 w-5 text-[#1B365D]" />
                                                </div>
                                                <span className="font-semibold tracking-wide drop-shadow-md" style={{ fontFamily: 'Inter, sans-serif' }}>
                                        {district.churches} Churches
                                    </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="w-full lg:w-1/2">
                                    <Card className="border-t-8 border-t-[#D4AF37] shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-xl overflow-hidden">
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-3xl md:text-4xl text-[#1B365D]" style={{ fontFamily: 'Lora, serif' }}>
                                                {district.name}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-8">
                                            <p className="text-gray-600 text-lg leading-relaxed italic" style={{ fontFamily: 'Inter, sans-serif' }}>
                                                {district.description}
                                            </p>

                                            {/* Counties Served */}
                                            <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100">
                                                <div className="flex items-center gap-2 mb-4">
                                                    <MapPin className="h-5 w-5 text-[#D4AF37]" />
                                                    <h4 className="font-bold uppercase tracking-widest text-xs text-[#1B365D]" style={{ fontFamily: 'Inter, sans-serif' }}>
                                                        Jurisdiction Coverage
                                                    </h4>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {district.coverage.map((county) => (
                                                        <span
                                                            key={county}
                                                            className="px-3 py-1 bg-white text-[#1B365D] text-xs font-bold rounded-md border border-gray-200 shadow-sm hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-200"
                                                            style={{ fontFamily: 'Inter, sans-serif' }}
                                                        >
                                                {county}
                                            </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* CTA Button */}
                                            <Button
                                                asChild
                                                size="lg"
                                                className="w-full bg-[#1B365D] hover:bg-[#D4AF37] hover:text-[#1B365D] text-white shadow-lg transition-all duration-300 group rounded-full py-6"
                                                style={{ fontFamily: 'Inter, sans-serif' }}
                                            >
                                                <Link
                                                    to={
                                                        district.id === "alachua-central" ? "/AlachuaCentral" :
                                                            district.id === "suwannee-north" ? "/SuwanneeNorth" :
                                                                "/South"
                                                    }
                                                >
                                                    <span className="font-semibold tracking-wide">Learn More About {district.name.split(' ')[0]}</span>
                                                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                                                </Link>
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="py-20 bg-[#1B365D] text-white relative overflow-hidden">
                {/* Gold accent elements */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <Users className="h-16 w-16 mx-auto mb-6 text-[#D4AF37]" />
                        <h2 className="text-4xl md:text-5xl mb-6" style={{ fontFamily: 'Lora, serif' }}>
                            Join Us in Service
                        </h2>
                        <p className="text-xl mb-8 text-white/90 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                            Whether you're a lifelong member or new to our organization, there's a place for you in the
                            East Conference Lay Organization. Connect with your local district and discover opportunities
                            to serve, grow, and make a difference in your community.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                asChild
                                size="lg"
                                className="bg-[#D4AF37] hover:bg-[#B8941F] text-[#1B365D] border-0 shadow-lg text-base"
                                style={{ fontFamily: 'Inter, sans-serif' }}
                            >
                                <Link to="/">Learn About ECLO</Link>
                            </Button>

                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1B365D] text-base"
                                style={{ fontFamily: 'Inter, sans-serif' }}
                            >
                                {/* Using a hash link if your contact section is on the home page */}
                                <Link to="/#contact">Contact Us</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
