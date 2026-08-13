'use client';
import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import Link from "next/link";

const ROTATOR = [
    { line: "Ye are a chosen generation, a royal priesthood... that ye should shew forth the praises of him who hath called you.", ref: "1 Peter 2:9" },
    { line: "Having then gifts differing according to the grace that is given to us, let us use them", ref: "Romans 12:6" },
    { line: "For the perfecting of the saints, for the work of the ministry, for the edifying of the body of Christ.", ref: "Ephesians 4:12" },
    { line: "And let us not be weary in well doing: for in due season we shall reap, if we faint not.", ref: "Galatians 6:9" },
    { line: "Be ye stedfast, unmoveable, always abounding in the work of the Lord, forasmuch as ye know that your labour is not in vain.", ref: "1 Corinthians 15:58" },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;500;600&display=swap');

  .hero-medallion {
    animation: spin 150s linear infinite;
    transform-origin: center;
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-60px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .animate-slide-down {
    animation: slideDown 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .animate-fade-in {
    animation: fadeIn 0.7s ease both;
    animation-delay: 0.85s;
  }

  .animate-bottom-left-1 {
    animation: fadeUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: 1.1s;
  }

  .animate-bottom-left-2 {
    animation: fadeUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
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

  .rotator-line {
    animation: fadeUp 0.6s ease both;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(243,238,221,0.35);
    border: none;
    cursor: pointer;
    transition: background 0.3s ease, transform 0.3s ease;
    padding: 0;
  }

  .dot.dot-active {
    background: #D4AF37;
    transform: scale(1.3);
  }

  @media (prefers-reduced-motion: reduce) {
    .hero-medallion { animation: none; }
  }
`;

export function Hero() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % ROTATOR.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <style>{styles}</style>

            <section
                id="home"
                className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
                style={{
                    background: "radial-gradient(circle at 50% 35%, #1B365D 0%, #132743 55%, #0E1F36 100%)",
                }}
            >
                {/* Rose window medallion — signature element */}
                <div
                    className="absolute pointer-events-none"
                    style={{
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "min(900px, 130vw)",
                        height: "min(900px, 130vw)",
                        opacity: 0.16,
                    }}
                >
                    <svg viewBox="0 0 600 600" className="hero-medallion w-full h-full">
                        <circle cx="300" cy="300" r="280" fill="none" stroke="#D4AF37" strokeWidth="1" />
                        <circle cx="300" cy="300" r="220" fill="none" stroke="#D4AF37" strokeWidth="1" />
                        <circle cx="300" cy="300" r="160" fill="none" stroke="#D4AF37" strokeWidth="1" />
                        <circle cx="300" cy="300" r="100" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
                        {Array.from({ length: 16 }).map((_, i) => {
                            const angle = (i * 360) / 16;
                            return (
                                <line
                                    key={i}
                                    x1="300"
                                    y1="20"
                                    x2="300"
                                    y2="300"
                                    stroke="#D4AF37"
                                    strokeWidth="1"
                                    transform={`rotate(${angle} 300 300)`}
                                />
                            );
                        })}
                        {Array.from({ length: 8 }).map((_, i) => {
                            const angle = (i * 360) / 8;
                            return (
                                <ellipse
                                    key={i}
                                    cx="300"
                                    cy="120"
                                    rx="26"
                                    ry="70"
                                    fill="none"
                                    stroke="#D4AF37"
                                    strokeWidth="1.25"
                                    transform={`rotate(${angle} 300 300)`}
                                />
                            );
                        })}
                        <circle cx="300" cy="300" r="6" fill="#D4AF37" />
                    </svg>
                </div>

                {/* Subtle vignette so text stays legible over the medallion */}
                <div
                    className="absolute inset-0 z-0 pointer-events-none"
                    style={{
                        background: "radial-gradient(circle at 50% 45%, rgba(19,39,67,0) 0%, rgba(14,31,54,0.55) 75%)",
                    }}
                />

                {/* Rotator indicators — bottom center */}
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
                    {ROTATOR.map((_, i) => (
                        <button
                            key={i}
                            className={`dot${i === current ? " dot-active" : ""}`}
                            onClick={() => setCurrent(i)}
                            aria-label={`Go to line ${i + 1}`}
                        />
                    ))}
                </div>

                {/* Hero Content */}
                <div className="relative z-10 container mx-auto px-6 py-20 text-center">
                    <div className="max-w-4xl mx-auto space-y-8">

                        <p
                            className="animate-slide-down"
                            style={{
                                fontFamily: "'Inter', system-ui, sans-serif",
                                fontWeight: 600,
                                fontSize: "0.8rem",
                                letterSpacing: "0.35em",
                                textTransform: "uppercase",
                                color: "#D4AF37",
                            }}
                        >
                            11th Episcopal District &middot; AME Church
                        </p>

                        <h1
                            className="leading-tight tracking-tight animate-slide-down"
                            style={{
                                fontFamily: "Lora, serif",
                                fontWeight: "bold",
                                fontSize: "clamp(2.75rem, 7vw, 4.25rem)",
                                textAlign: "center",
                                color: "#F3EEDD",
                            }}
                        >
                            East Conference Lay Organization
                        </h1>

                        <div
                            className="animate-fade-in"
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "1rem",
                                padding: "0.5rem 0",
                            }}
                        >
                            <span style={{ display: "block", width: "60px", borderTop: "1px solid #D4AF37" }} />
                            <div
                                style={{
                                    height: "8px",
                                    width: "8px",
                                    backgroundColor: "#D4AF37",
                                    borderRadius: "50%",
                                    flexShrink: 0,
                                }}
                            />
                            <span style={{ display: "block", width: "60px", borderTop: "1px solid #D4AF37" }} />
                        </div>

                        <p
                            className="max-w-2xl mx-auto leading-relaxed animate-bottom-left-1"
                            style={{
                                fontFamily: "'Inter', system-ui, sans-serif",
                                fontWeight: 400,
                                fontSize: "clamp(1.05rem, 2.2vw, 1.3rem)",
                                textAlign: "center",
                                color: "rgba(243, 238, 221, 0.8)",
                            }}
                        >
                            Equipping the laity of North Central Florida to serve — in worship, leadership, and community.
                        </p>

                        {/* CTA Buttons */}
                        <div
                            className="animate-fade-up-buttons"
                            style={{
                                display: "flex",
                                flexDirection: "row",
                                gap: "1rem",
                                justifyContent: "center",
                                alignItems: "center",
                                paddingTop: "1rem",
                            }}
                        >
                            <Link href="/mission">
                                <Button
                                    size="lg"
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: "1rem",
                                        padding: "1.5rem 2.5rem",
                                        backgroundColor: "#D4AF37",
                                        color: "#132743",
                                        border: "none",
                                        borderRadius: "0.5rem",
                                        cursor: "pointer",
                                        fontWeight: "600",
                                    }}
                                >
                                    Learn More
                                </Button>
                            </Link>
                            <Link href="#Docs">
                                <Button
                                    size="lg"
                                    variant="outline"
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: "1rem",
                                        padding: "1.5rem 2.5rem",
                                        backgroundColor: "transparent",
                                        color: "#F3EEDD",
                                        border: "2px solid rgba(243,238,221,0.6)",
                                        borderRadius: "0.5rem",
                                        cursor: "pointer",
                                        fontWeight: "600",
                                    }}
                                >
                                    Conference Resources
                                </Button>
                            </Link>
                        </div>

                        {/* Scripture / mission rotator — replaces image carousel copy */}
                        <div className="animate-fade-up-tagline" style={{ paddingTop: "1.75rem", minHeight: "3.5rem" }}>
                            <p
                                key={current}
                                className="rotator-line"
                                style={{
                                    fontFamily: "'Lora', serif",
                                    fontSize: "clamp(1.05rem, 3vw, 1.3rem)",
                                    fontStyle: "italic",
                                    letterSpacing: "0.01em",
                                    color: "#D4AF37",
                                    textAlign: "center",
                                }}
                            >
                                &ldquo;{ROTATOR[current].line}&rdquo;
                                <span
                                    style={{
                                        display: "block",
                                        fontFamily: "'Inter', sans-serif",
                                        fontStyle: "normal",
                                        fontSize: "0.75rem",
                                        letterSpacing: "0.2em",
                                        textTransform: "uppercase",
                                        color: "rgba(243, 238, 221, 0.55)",
                                        marginTop: "0.5rem",
                                    }}
                                >
                                    {ROTATOR[current].ref}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}