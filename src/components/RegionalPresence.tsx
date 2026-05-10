'use client';
import { MapPin } from "lucide-react";
import { useEffect, useRef } from "react";

const SERVED = new Set([
    'Alachua','Baker','Bradford','Clay','Columbia',
    'Dixie','Duval','Flagler','Gilchrist','Hamilton',
    'Lafayette','Levy','Nassau','Putnam','St. Johns',
    'Suwannee','Union'
]);

const DISTRICT_MAP: Record<string, string> = {
    'Alachua': 'Alachua-Central','Bradford': 'Alachua-Central','Gilchrist': 'Alachua-Central',
    'Levy': 'Alachua-Central','Union': 'Alachua-Central',
    'Clay': 'South','Flagler': 'South','Putnam': 'South','St. Johns': 'South',
    'Duval': 'South, Suwannee-North, Alachua-Central','Nassau': 'South','Baker': 'South',
    'Columbia': 'Suwannee-North','Dixie': 'Suwannee-North','Hamilton': 'Suwannee-North',
    'Lafayette': 'Suwannee-North','Suwannee': 'Suwannee-North'
};

const DISTRICT_COLORS: Record<string, string> = {
    'Alachua-Central': '#1B4F8A',
    'South': '#2D7A4F',
    'Suwannee-North': '#8B4513'
};

// ✅ FIPS → name lookup (us-atlas doesn't include names on county features)
const FL_FIPS: Record<string, string> = {
    '12001': 'Alachua',    '12003': 'Baker',      '12005': 'Bay',
    '12007': 'Bradford',   '12009': 'Brevard',     '12011': 'Broward',
    '12013': 'Calhoun',    '12015': 'Charlotte',   '12017': 'Citrus',
    '12019': 'Clay',       '12021': 'Collier',     '12023': 'Columbia',
    '12027': 'DeSoto',     '12029': 'Dixie',       '12031': 'Duval',
    '12033': 'Escambia',   '12035': 'Flagler',     '12037': 'Franklin',
    '12039': 'Gadsden',    '12041': 'Gilchrist',   '12043': 'Glades',
    '12045': 'Gulf',       '12047': 'Hamilton',    '12049': 'Hardee',
    '12051': 'Hendry',     '12053': 'Hernando',    '12055': 'Highlands',
    '12057': 'Hillsborough','12059': 'Holmes',     '12061': 'Indian River',
    '12063': 'Jackson',    '12065': 'Jefferson',   '12067': 'Lafayette',
    '12069': 'Lake',       '12071': 'Lee',         '12073': 'Leon',
    '12075': 'Levy',       '12077': 'Liberty',     '12079': 'Madison',
    '12081': 'Manatee',    '12083': 'Marion',      '12085': 'Martin',
    '12086': 'Miami-Dade', '12087': 'Monroe',      '12089': 'Nassau',
    '12091': 'Okaloosa',   '12093': 'Okeechobee',  '12095': 'Orange',
    '12097': 'Osceola',    '12099': 'Palm Beach',  '12101': 'Pasco',
    '12103': 'Pinellas',   '12105': 'Polk',        '12107': 'Putnam',
    '12109': 'St. Johns',  '12111': 'St. Lucie',   '12113': 'Santa Rosa',
    '12115': 'Sarasota',   '12117': 'Seminole',    '12119': 'Sumter',
    '12121': 'Suwannee',   '12123': 'Taylor',      '12125': 'Union',
    '12127': 'Volusia',    '12129': 'Wakulla',     '12131': 'Walton',
    '12133': 'Washington',
};

export function RegionalPresence() {
    const svgRef = useRef<SVGSVGElement>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);

    const counties = [
        'Alachua','Baker','Bradford','Clay','Columbia',
        'Dixie','Duval','Flagler','Gilchrist','Hamilton',
        'Lafayette','Levy','Nassau','Putnam','St. Johns',
        'Suwannee','Union'
    ];

    useEffect(() => {
        let d3: any, topojson: any;

        const loadScripts = async () => {
            await Promise.all([
                loadScript('https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js'),
                loadScript('https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js'),
            ]);
            d3 = (window as any).d3;
            topojson = (window as any).topojson;

            const res = await fetch('https://cdn.jsdelivr.net/npm/us-atlas@3/counties-10m.json');
            const us = await res.json();

            if (!us?.objects?.counties) {
                console.error('TopoJSON counties object not found. Available keys:', Object.keys(us?.objects ?? {}));
                return;
            }

            const allCounties = topojson.feature(us, us.objects.counties);
            const flCounties = allCounties.features.filter((d: any) =>
                String(d.id).startsWith('12')
            );

            const svg = d3.select(svgRef.current);
            svg.selectAll('*').remove();

            const proj = d3.geoMercator().fitSize([460, 500], {
                type: 'FeatureCollection',
                features: flCounties,
            });
            const path = d3.geoPath().projection(proj);

            // ✅ Helper: resolve name from FIPS id since us-atlas has no name property
            const getName = (d: any): string =>
                FL_FIPS[String(d.id)] ?? d.properties?.name ?? '';

            svg.selectAll('path')
                .data(flCounties)
                .join('path')
                .attr('d', path)
                .attr('fill', (d: any) => {
                    const name = getName(d);
                    if (!SERVED.has(name)) return '#e5e7eb';
                    const dist = DISTRICT_MAP[name];
                    return dist ? DISTRICT_COLORS[dist] : '#1B4F8A';
                })
                .attr('fill-opacity', (d: any) => SERVED.has(getName(d)) ? 0.75 : 0.5)
                .attr('stroke', '#d1d5db')
                .attr('stroke-width', (d: any) => SERVED.has(getName(d)) ? 0.8 : 0.4)
                .style('cursor', 'pointer')
                .style('transition', 'opacity 0.15s')
                .on('mousemove', function (event: MouseEvent, d: any) {
                    const name = getName(d);
                    if (!name) return;
                    const served = SERVED.has(name);
                    const dist = DISTRICT_MAP[name] || '';
                    const tooltip = tooltipRef.current;
                    if (!tooltip) return;
                    tooltip.style.opacity = '1';
                    tooltip.style.left = event.offsetX + 10 + 'px';
                    tooltip.style.top = event.offsetY - 30 + 'px';
                    tooltip.innerHTML = `<strong>${name} County</strong>${
                        served
                            ? `<br/><span style="color:#6b7280">${dist} District</span>`
                            : `<br/><span style="color:#6b7280">Not served</span>`
                    }`;
                })
                .on('mouseleave', function () {
                    if (tooltipRef.current) tooltipRef.current.style.opacity = '0';
                });
        };

        loadScripts();
    }, []);

    return (
        <section className="max-w-7xl mx-auto px-6 py-24">
            <div className="text-center mb-12">
                <h2 className="text-4xl text-primary mb-3">
                    Serving AME Churches Across North & Northeast Florida
                </h2>
                <p className="text-xl text-gray-600">17 Counties United in Faith and Service</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
                {/* Left Column - Real Map */}
                <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200 relative">
                    <div
                        ref={tooltipRef}
                        style={{ opacity: 0, transition: 'opacity 0.15s' }}
                        className="absolute z-10 bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs pointer-events-none max-w-[180px]"
                    />
                    <svg
                        ref={svgRef}
                        width="100%"
                        viewBox="0 0 460 500"
                    />
                    {/* District Legend */}
                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
                        {Object.entries(DISTRICT_COLORS).map(([district, color]) => (
                            <div key={district} className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
                                <span>{district}</span>
                            </div>
                        ))}
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-sm bg-gray-200" />
                            <span>Other counties</span>
                        </div>
                    </div>
                </div>

                {/* Right Column - Content */}
                <div className="space-y-6">
                    <p className="text-lg text-gray-700 leading-relaxed">
                        The East Conference Lay Organization serves AME churches throughout{' '}
                        <strong className="text-primary">North and Northeast Florida</strong>, supporting
                        lay members, local ministries, and district-wide initiatives across 17 counties.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        As part of the 11th Episcopal District of the AME Church, our conference brings
                        together diverse communities united in faith and service. We work alongside local
                        churches to strengthen lay leadership, coordinate regional events, and support
                        spiritual growth throughout our region.
                    </p>
                    <div className="bg-secondary rounded-xl p-6 space-y-3">
                        <div className="flex items-center gap-2 mb-4">
                            <MapPin className="h-5 w-5 text-primary" />
                            <h3 className="font-semibold text-primary">17 Counties We Serve:</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
                            {counties.map((county) => (
                                <div key={county} className="flex items-center gap-2">
                                    <span
                                        className="w-2 h-2 rounded-sm inline-block"
                                        style={{ backgroundColor: DISTRICT_COLORS[DISTRICT_MAP[county]] || '#1B4F8A' }}
                                    />
                                    <span>{county} County</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
                        <h3 className="font-semibold text-primary mb-2">Three Active Districts</h3>
                        <p className="text-gray-700 text-sm leading-relaxed">
                            Our conference is organized into three geographic districts—Alachua-Central,
                            South, and Suwannee-North—each with dedicated leadership serving their local
                            churches and communities.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function loadScript(src: string): Promise<void> {
    return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve();
        const script = document.createElement('script');
        script.src = src;
        script.onload = () => resolve();
        script.onerror = reject;
        document.head.appendChild(script);
    });
}