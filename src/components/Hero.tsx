import { Button } from "../components/ui/button"
import {Link} from "react-router-dom";
import {HashLink} from "react-router-hash-link";

export function Hero() {
    return (
        <section
            id="home"
    className="relative min-h-screen w-full  flex items-center justify-center overflow-hidden"

            style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),url('https://images.unsplash.com/photo-1592246337164-362fc4fa5a21?q=80&w=2000')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
        >
            <div className="absolute inset-0 bg-black/40 z-0"></div>


            {/* Hero Content */}
            <div className="relative z-10 container mx-auto px-6 py-20 text-center">
                <div className="max-w-4xl mx-auto space-y-8">
                    {/* Main Headline */}
                    <h1
                        className="text-white leading-tight tracking-tight"
                        style={{
                            fontFamily: 'Lora, serif',
                            fontWeight: 'bold',      // Changed from fontStyle
                            fontSize: 'clamp(3rem, 8vw, 4.5rem)', // This makes it responsive like your md/lg classes
                            textAlign: 'center',
                            color: 'white'
                        }}
                    >
                        East Conference Lay Organization
                    </h1>

                    {/* Decorative Divider */}
                    <div className="flex items-center justify-center gap-4 py-4 relative z-20">
                        {/* Left Line */}
                        <span
                            style={{
                                display: 'block',
                                width: '80px',
                                borderTop: '2px solid #D4AF37',
                                alignSelf: 'center'
                            }}
                        />

                        {/* The Dot - Forced with inline dimensions */}
                        <div
                            style={{
                                height: '12px',
                                width: '12px',
                                backgroundColor: '#D4AF37',
                                borderRadius: '50%',
                                flexShrink: 0,
                                boxShadow: '0 0 10px rgba(212, 175, 55, 0.8)',
                                display: 'block'
                            }}
                        />

                        {/* Right Line */}
                        <span
                            style={{
                                display: 'block',
                                width: '80px',
                                borderTop: '2px solid #D4AF37',
                                alignSelf: 'center'
                            }}
                        />
                    </div>

                    {/* Subtitle */}
                    <p
                        className="max-w-3xl mx-auto leading-relaxed tracking-wide"
                        style={{
                            fontFamily: "'Inter', system-ui, sans-serif",
                            fontWeight: '500', // Medium weight is usually better for subtitles than Bold
                            fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)', // Scalable from ~18px to 24px
                            textAlign: 'center',
                            color: 'rgba(255, 255, 255, 0.95)', // Matches your text-white/95
                            marginTop: '1.5rem'
                        }}>
                        A Division of the African Methodist Episcopal Church
                    </p>
                    <p
                        className="max-w-3xl mx-auto leading-relaxed tracking-wide"
                        style={{
                            fontFamily: "'Inter', system-ui, sans-serif",
                            fontWeight: '500', // Medium weight is usually better for subtitles than Bold
                            fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)', // Scalable from ~18px to 24px
                            textAlign: 'center',
                            color: 'rgba(255, 255, 255, 0.95)', // Matches your text-white/95
                            marginTop: '0.5rem'
                        }}>
                        11th Episcopal District
                    </p>

                    {/* Call-to-Action Buttons */}
                    <div style={{
                        display: 'flex',
                        flexDirection: 'row', // Use 'column' for mobile if needed
                        gap: '1rem',
                        justifyContent: 'center',
                        alignItems: 'center',
                        paddingTop: '1.5rem'
                    }}>
                        <Link
                            to="/mission">
                            <Button
                                size="lg"
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '1rem',
                                    padding: '1.5rem 2.5rem',
                                    backgroundColor: '#FFFFFF',
                                    color: '#1B365D',
                                    border: 'none',
                                    borderRadius: '0.5rem',
                                    cursor: 'pointer',
                                    fontWeight: '600',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                                }}
                            >
                                Learn More
                            </Button>
                        </Link>
                        <HashLink to="#Docs">


                            <Button
                                size="lg"
                                variant="outline"
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '1rem',
                                    padding: '1.5rem 2.5rem',
                                    backgroundColor: 'transparent',
                                    color: '#FFFFFF',
                                    border: '2px solid #FFFFFF',
                                    borderRadius: '0.5rem',
                                    cursor: 'pointer',
                                    fontWeight: '600'
                                }}
                            >
                                Conference Resources
                            </Button>
                        </HashLink>
                    </div>

                    {/* Tagline */}
                    <div style={{paddingTop: '2rem'}}>
                        <p style={{
                            fontFamily: "'Lora', serif",
                            fontSize: 'clamp(1.25rem, 4vw, 1.875rem)',
                            fontStyle: 'italic',
                            letterSpacing: '0.025em',
                            color: '#D4AF37',
                            textAlign: 'center',
                            textShadow: '0px 2px 4px rgba(0,0,0,0.3)'
                        }}>
                            Equipping for Excellence, Serving in Faith
                        </p>
                    </div>
                </div>
            </div>

        </section>
    );
}
