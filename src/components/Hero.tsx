import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const SLIDES = [
    "/convention1.jpg",
    "/convention2.jpg",
    "/convention3.jpg",
    "/convention4.jpg",
    "/convention5.jpg",
    "/convention6.jpg",
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;500;600&display=swap');

  .hero-slide {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    transition: opacity 1.8s ease-in-out;
    opacity: 0;
  }

  .hero-slide.active {
    opacity: 1;
  }

  /* Title: slides down from top */
  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-60px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Subtitle line 1: slides in from bottom-left */
  @keyframes slideFromBottomLeft {
    from {
      opacity: 0;
      transform: translate(-40px, 40px);
    }
    to {
      opacity: 1;
      transform: translate(0, 0);
    }
  }

  /* Subtitle line 2: slides in from bottom-left with slight delay */
  @keyframes slideFromBottomLeft2 {
    from {
      opacity: 0;
      transform: translate(-40px, 40px);
    }
    to {
      opacity: 1;
      transform: translate(0, 0);
    }
  }

  /* Divider: fade in */
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  /* Buttons + tagline: fade up */
  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-slide-down {
    animation: slideDown 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .animate-fade-in {
    animation: fadeIn 0.7s ease both;
    animation-delay: 0.85s;
  }

  .animate-bottom-left-1 {
    animation: slideFromBottomLeft 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: 1.1s;
  }

  .animate-bottom-left-2 {
    animation: slideFromBottomLeft2 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: 1.3s;
  }

  .animate-fade-up-buttons {
    animation: fadeUp 0.7s ease both;
    animation-delay: 1.55s;
  }

  .animate-fade-up-tagline {
    animation: fadeUp 0.7s ease both;
    animation-delay: 1.75s;
  }

  /* Carousel dot indicators */
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(255,255,255,0.4);
    border: none;
    cursor: pointer;
    transition: background 0.3s ease, transform 0.3s ease;
    padding: 0;
  }

  .dot.dot-active {
    background: #D4AF37;
    transform: scale(1.3);
  }
`;

export function Hero() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % SLIDES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <style>{styles}</style>

            <section
                id="home"
                className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
            >
                {/* Background Carousel Slides */}
                {SLIDES.map((src, i) => (
                    <div
                        key={i}
                        className={`hero-slide${i === current ? " active" : ""}`}
                        style={{ backgroundImage: `url('${src}')` }}
                    />
                ))}

                {/* Dark overlay */}
                <div
                    className="absolute inset-0 z-0"
                    style={{ background: "linear-gradient(rgba(0,0,0,0.62), rgba(0,0,0,0.62))" }}
                />

                {/* Slide dot indicators — bottom center */}
                <div
                    style={{
                        position: "absolute",
                        bottom: "2rem",
                        left: "50%",
                        transform: "translateX(-50%)",
                        display: "flex",
                        gap: "0.5rem",
                        zIndex: 20,
                    }}
                >
                    {SLIDES.map((_, i) => (
                        <button
                            key={i}
                            className={`dot${i === current ? " dot-active" : ""}`}
                            onClick={() => setCurrent(i)}
                            aria-label={`Go to slide ${i + 1}`}
                        />
                    ))}
                </div>

                {/* Hero Content */}
                <div className="relative z-10 container mx-auto px-6 py-20 text-center">
                    <div className="max-w-4xl mx-auto space-y-8">

                        {/* Main Headline — slides down from top */}
                        <h1
                            className="text-white leading-tight tracking-tight animate-slide-down"
                            style={{
                                fontFamily: "Lora, serif",
                                fontWeight: "bold",
                                fontSize: "clamp(3rem, 8vw, 4.5rem)",
                                textAlign: "center",
                                color: "white",
                            }}
                        >
                            East Conference Lay Organization
                        </h1>

                        {/* Decorative Divider — fades in */}
                        <div
                            className="animate-fade-in"
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "1rem",
                                padding: "1rem 0",
                            }}
                        >
                            <span style={{ display: "block", width: "80px", borderTop: "2px solid #D4AF37" }} />
                            <div
                                style={{
                                    height: "12px",
                                    width: "12px",
                                    backgroundColor: "#D4AF37",
                                    borderRadius: "50%",
                                    flexShrink: 0,
                                    boxShadow: "0 0 10px rgba(212, 175, 55, 0.8)",
                                }}
                            />
                            <span style={{ display: "block", width: "80px", borderTop: "2px solid #D4AF37" }} />
                        </div>

                        {/* Subtitles — slide in from bottom-left */}
                        <p
                            className="max-w-3xl mx-auto leading-relaxed tracking-wide animate-bottom-left-1"
                            style={{
                                fontFamily: "'Inter', system-ui, sans-serif",
                                fontWeight: "500",
                                fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
                                textAlign: "center",
                                color: "rgba(255, 255, 255, 0.95)",
                                marginTop: "1.5rem",
                            }}
                        >
                            A Division of the African Methodist Episcopal Church
                        </p>
                        <p
                            className="max-w-3xl mx-auto leading-relaxed tracking-wide animate-bottom-left-2"
                            style={{
                                fontFamily: "'Inter', system-ui, sans-serif",
                                fontWeight: "500",
                                fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
                                textAlign: "center",
                                color: "rgba(255, 255, 255, 0.95)",
                                marginTop: "0.5rem",
                            }}
                        >
                            11th Episcopal District
                        </p>

                        {/* CTA Buttons — fade up */}
                        <div
                            className="animate-fade-up-buttons"
                            style={{
                                display: "flex",
                                flexDirection: "row",
                                gap: "1rem",
                                justifyContent: "center",
                                alignItems: "center",
                                paddingTop: "1.5rem",
                            }}
                        >
                            <Link to="/mission">
                                <Button
                                    size="lg"
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: "1rem",
                                        padding: "1.5rem 2.5rem",
                                        backgroundColor: "#FFFFFF",
                                        color: "#1B365D",
                                        border: "none",
                                        borderRadius: "0.5rem",
                                        cursor: "pointer",
                                        fontWeight: "600",
                                        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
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
                                        fontSize: "1rem",
                                        padding: "1.5rem 2.5rem",
                                        backgroundColor: "transparent",
                                        color: "#FFFFFF",
                                        border: "2px solid #FFFFFF",
                                        borderRadius: "0.5rem",
                                        cursor: "pointer",
                                        fontWeight: "600",
                                    }}
                                >
                                    Conference Resources
                                </Button>
                            </HashLink>
                        </div>

                        {/* Tagline — fade up */}
                        <div className="animate-fade-up-tagline" style={{ paddingTop: "2rem" }}>
                            <p
                                style={{
                                    fontFamily: "'Lora', serif",
                                    fontSize: "clamp(1.25rem, 4vw, 1.875rem)",
                                    fontStyle: "italic",
                                    letterSpacing: "0.025em",
                                    color: "#D4AF37",
                                    textAlign: "center",
                                    textShadow: "0px 2px 4px rgba(0,0,0,0.3)",
                                }}
                            >
                                Equipping for Excellence, Serving in Faith
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
