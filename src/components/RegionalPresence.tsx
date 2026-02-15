import { MapPin } from "lucide-react";

export function RegionalPresence() {
    const counties = [
        'Alachua', 'Baker', 'Bradford', 'Clay', 'Columbia',
        'Dixie', 'Duval', 'Flagler', 'Gilchrist', 'Hamilton',
        'Lafayette', 'Levy', 'Nassau', 'Putnam', 'St. Johns',
        'Suwannee', 'Union'
    ];

    return (
        <section className="max-w-7xl mx-auto px-6 py-24">
            <div className="text-center mb-12">
                <h2 className="text-4xl text-primary mb-3"
                >Serving AME Churches Across North & Northeast Florida</h2>
                <p className="text-xl text-gray-600">17 Counties United in Faith and Service</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Left Column - Map Visual */}
                <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200">
                    <div className="aspect-square bg-secondary rounded-xl overflow-hidden relative">
                        {/* Simplified North/Northeast Florida Map */}
                        <svg viewBox="0 0 400 400" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* North/Northeast Florida outline - simplified shape */}
                            <path
                                d="M 320 80 L 380 100 L 390 150 L 385 200 L 370 240 L 350 270 L 320 290 L 280 300 L 240 305 L 200 300 L 160 290 L 120 275 L 90 250 L 70 220 L 55 180 L 50 140 L 60 100 L 80 70 L 120 55 L 170 50 L 220 55 L 270 65 Z"
                                fill="#1B365D"
                                opacity="0.1"
                                stroke="#1B365D"
                                strokeWidth="2"
                            />

                            {/* County boundaries - simplified grid */}
                            <line x1="120" y1="55" x2="120" y2="275" stroke="#1B365D" strokeWidth="1" opacity="0.3" />
                            <line x1="170" y1="50" x2="160" y2="290" stroke="#1B365D" strokeWidth="1" opacity="0.3" />
                            <line x1="220" y1="55" x2="200" y2="300" stroke="#1B365D" strokeWidth="1" opacity="0.3" />
                            <line x1="270" y1="65" x2="240" y2="305" stroke="#1B365D" strokeWidth="1" opacity="0.3" />
                            <line x1="320" y1="80" x2="280" y2="300" stroke="#1B365D" strokeWidth="1" opacity="0.3" />

                            <line x1="60" y1="100" x2="380" y2="100" stroke="#1B365D" strokeWidth="1" opacity="0.3" />
                            <line x1="55" y1="180" x2="385" y2="200" stroke="#1B365D" strokeWidth="1" opacity="0.3" />
                            <line x1="70" y1="220" x2="370" y2="240" stroke="#1B365D" strokeWidth="1" opacity="0.3" />

                            {/* Church location pins - representing districts and key churches */}
                            <circle cx="360" cy="110" r="7" fill="#1B365D" />
                            <circle cx="340" cy="140" r="7" fill="#1B365D" />
                            <circle cx="320" cy="170" r="7" fill="#1B365D" />
                            <circle cx="310" cy="210" r="7" fill="#1B365D" />
                            <circle cx="285" cy="250" r="7" fill="#1B365D" />
                            <circle cx="250" cy="270" r="7" fill="#1B365D" />
                            <circle cx="210" cy="280" r="7" fill="#1B365D" />
                            <circle cx="170" cy="275" r="7" fill="#1B365D" />
                            <circle cx="140" cy="250" r="7" fill="#1B365D" />
                            <circle cx="110" cy="220" r="7" fill="#1B365D" />
                            <circle cx="90" cy="180" r="7" fill="#1B365D" />
                            <circle cx="85" cy="140" r="7" fill="#1B365D" />
                            <circle cx="100" cy="100" r="7" fill="#1B365D" />
                            <circle cx="140" cy="80" r="7" fill="#1B365D" />
                            <circle cx="190" cy="75" r="7" fill="#1B365D" />
                            <circle cx="240" cy="85" r="7" fill="#1B365D" />
                            <circle cx="290" cy="95" r="7" fill="#1B365D" />

                            {/* Key county labels */}
                            <text x="350" y="105" fontSize="11" fill="#1B365D" fontWeight="600">Nassau</text>
                            <text x="320" y="135" fontSize="11" fill="#1B365D" fontWeight="600">Duval</text>
                            <text x="295" y="165" fontSize="11" fill="#1B365D" fontWeight="600">St. Johns</text>
                            <text x="285" y="205" fontSize="11" fill="#1B365D" fontWeight="600">Flagler</text>
                            <text x="260" y="245" fontSize="11" fill="#1B365D" fontWeight="600">Putnam</text>
                            <text x="205" y="265" fontSize="11" fill="#1B365D" fontWeight="600">Alachua</text>
                            <text x="145" y="240" fontSize="11" fill="#1B365D" fontWeight="600">Levy</text>
                            <text x="95" y="210" fontSize="11" fill="#1B365D" fontWeight="600">Dixie</text>
                            <text x="70" y="165" fontSize="11" fill="#1B365D" fontWeight="600">Lafayette</text>
                            <text x="60" y="125" fontSize="11" fill="#1B365D" fontWeight="600">Suwannee</text>
                            <text x="85" y="90" fontSize="11" fill="#1B365D" fontWeight="600">Hamilton</text>
                            <text x="135" y="70" fontSize="11" fill="#1B365D" fontWeight="600">Columbia</text>
                            <text x="180" y="65" fontSize="11" fill="#1B365D" fontWeight="600">Baker</text>
                            <text x="230" y="75" fontSize="11" fill="#1B365D" fontWeight="600">Bradford</text>
                            <text x="175" y="255" fontSize="10" fill="#1B365D" fontWeight="600">Gilchrist</text>
                            <text x="245" y="190" fontSize="10" fill="#1B365D" fontWeight="600">Clay</text>
                            <text x="130" y="165" fontSize="10" fill="#1B365D" fontWeight="600">Union</text>
                        </svg>
                    </div>

                    <div className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-primary"></div>
                            <span>AME Church Location</span>
                        </div>
                    </div>
                </div>

                {/* Right Column - Content */}
                <div className="space-y-6">
                    <p className="text-lg text-gray-700 leading-relaxed">
                        The East Conference Lay Organization serves AME churches throughout <strong className="text-primary">North and Northeast Florida</strong>, supporting lay members, local ministries, and district-wide initiatives across 17 counties.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                        As part of the 11th Episcopal District of the AME Church, our conference brings together diverse communities united in faith and service. We work alongside local churches to strengthen lay leadership, coordinate regional events, and support spiritual growth throughout our region.
                    </p>

                    <div className="bg-secondary rounded-xl p-6 space-y-3">
                        <div className="flex items-center gap-2 mb-4">
                            <MapPin className="h-5 w-5 text-primary" />
                            <h3 className="font-semibold text-primary">17 Counties We Serve:</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
                            {counties.map((county) => (
                                <div key={county} className="flex items-center gap-2">
                                    <span className="text-primary">•</span>
                                    <span>{county} County</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
                        <h3 className="font-semibold text-primary mb-2">Three Active Districts</h3>
                        <p className="text-gray-700 text-sm leading-relaxed">
                            Our conference is organized into three geographic districts—Alachua-Central, South, and Suwannee-North—each with dedicated leadership serving their local churches and communities.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
