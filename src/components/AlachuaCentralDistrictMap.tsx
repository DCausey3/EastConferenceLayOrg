'use client';
export function DistrictMiniMap() {
    return (
        <div className="mt-10 flex justify-center">
            <svg
                viewBox="0 0 300 420"
                className="w-64 h-auto"
                aria-label="Counties Served Map"
            >
                {/* Florida silhouette */}
                <path
                    d="M80 20 L140 30 L170 70 L200 120 L220 200 L210 300 L190 380 L140 400 L120 360 L110 300 L90 260 L70 200 L60 120 Z"
                    fill="#e5e7eb"
                    stroke="#9ca3af"
                    strokeWidth="2"
                />

                {/* Alachua County */}
                <circle cx="125" cy="165" r="12" fill="#2563eb" />
                <text x="145" y="170" className="fill-gray-800 text-xs">
                    Alachua
                </text>

                {/* Columbia County */}
                <circle cx="125" cy="135" r="10" fill="#2563eb" />
                <text x="145" y="140" className="fill-gray-800 text-xs">
                    Columbia
                </text>

                {/* Duval County (partial) */}
                <circle cx="170" cy="150" r="10" fill="#2563eb" />
                <text x="190" y="155" className="fill-gray-800 text-xs">
                    Duval
                </text>
            </svg>
        </div>
    );
}
