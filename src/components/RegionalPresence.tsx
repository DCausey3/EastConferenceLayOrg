'use client';
import { MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as d3 from "d3";
import * as topojson from "topojson-client";

// ─── Data ─────────────────────────────────────────────────────────────────────
const SERVED = new Set([
    'Alachua', 'Baker', 'Bradford', 'Clay', 'Columbia',
    'Dixie', 'Duval', 'Flagler', 'Gilchrist', 'Hamilton',
    'Lafayette', 'Levy', 'Nassau', 'Putnam', 'St. Johns',
    'Suwannee', 'Union',
]);

type DistrictKey = 'Alachua-Central' | 'South' | 'Suwannee-North';

const DISTRICT_MAP: Record<string, DistrictKey> = {
    'Alachua':   'Alachua-Central', 'Bradford': 'Alachua-Central',
    'Gilchrist': 'Alachua-Central', 'Levy':     'Alachua-Central',
    'Union':     'Alachua-Central',
    'Clay':      'South', 'Flagler': 'South', 'Putnam':    'South',
    'St. Johns': 'South', 'Nassau':  'South', 'Baker':     'South',
    'Duval':     'South',
    'Columbia':  'Suwannee-North', 'Dixie':    'Suwannee-North',
    'Hamilton':  'Suwannee-North', 'Lafayette':'Suwannee-North',
    'Suwannee':  'Suwannee-North',
};

const DISTRICT_COLORS: Record<DistrictKey, string> = {
    'Alachua-Central': '#1B4F8A',
    'South':           '#2D7A4F',
    'Suwannee-North':  '#8B4513',
};

const DISTRICT_INFO: Record<DistrictKey, { description: string; presiding: string }> = {
    'Alachua-Central': {
        description: 'Anchored by Gainesville and the University of Florida corridor, this district unites five counties across north-central Florida in shared lay ministry and community service.',
        presiding: 'Alachua-Central Presiding Elder District',
    },
    'South': {
        description: 'Stretching from the First Coast through the St. Johns River basin, this district encompasses Jacksonville and the rapidly growing northeast Florida coast.',
        presiding: 'South Presiding Elder District',
    },
    'Suwannee-North': {
        description: 'Rooted in the Suwannee River region, this district serves rural AME communities across five counties in the heart of North Florida.',
        presiding: 'Suwannee-North Presiding Elder District',
    },
};

// Counties organized by district for the panel
const COUNTIES_BY_DISTRICT: Record<DistrictKey, string[]> = {
    'Alachua-Central': ['Alachua', 'Bradford', 'Gilchrist', 'Levy', 'Union'],
    'South':           ['Baker', 'Clay', 'Duval', 'Flagler', 'Nassau', 'Putnam', 'St. Johns'],
    'Suwannee-North':  ['Columbia', 'Dixie', 'Hamilton', 'Lafayette', 'Suwannee'],
};

const FL_FIPS: Record<string, string> = {
    '12001': 'Alachua',    '12003': 'Baker',      '12005': 'Bay',
    '12007': 'Bradford',   '12009': 'Brevard',    '12011': 'Broward',
    '12013': 'Calhoun',    '12015': 'Charlotte',  '12017': 'Citrus',
    '12019': 'Clay',       '12021': 'Collier',    '12023': 'Columbia',
    '12027': 'DeSoto',     '12029': 'Dixie',      '12031': 'Duval',
    '12033': 'Escambia',   '12035': 'Flagler',    '12037': 'Franklin',
    '12039': 'Gadsden',    '12041': 'Gilchrist',  '12043': 'Glades',
    '12045': 'Gulf',       '12047': 'Hamilton',   '12049': 'Hardee',
    '12051': 'Hendry',     '12053': 'Hernando',   '12055': 'Highlands',
    '12057': 'Hillsborough','12059': 'Holmes',    '12061': 'Indian River',
    '12063': 'Jackson',    '12065': 'Jefferson',  '12067': 'Lafayette',
    '12069': 'Lake',       '12071': 'Lee',        '12073': 'Leon',
    '12075': 'Levy',       '12077': 'Liberty',    '12079': 'Madison',
    '12081': 'Manatee',    '12083': 'Marion',     '12085': 'Martin',
    '12086': 'Miami-Dade', '12087': 'Monroe',     '12089': 'Nassau',
    '12091': 'Okaloosa',   '12093': 'Okeechobee', '12095': 'Orange',
    '12097': 'Osceola',    '12099': 'Palm Beach', '12101': 'Pasco',
    '12103': 'Pinellas',   '12105': 'Polk',       '12107': 'Putnam',
    '12109': 'St. Johns',  '12111': 'St. Lucie',  '12113': 'Santa Rosa',
    '12115': 'Sarasota',   '12117': 'Seminole',   '12119': 'Sumter',
    '12121': 'Suwannee',   '12123': 'Taylor',     '12125': 'Union',
    '12127': 'Volusia',    '12129': 'Wakulla',    '12131': 'Walton',
    '12133': 'Washington',
};

// ─── Component ────────────────────────────────────────────────────────────────
export function RegionalPresence() {
    const svgRef     = useRef<SVGSVGElement>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);
    const panelRef   = useRef<HTMLDivElement>(null);

    const [hovered,  setHovered]  = useState<DistrictKey | null>(null);
    const [selected, setSelected] = useState<DistrictKey | null>(null);

    // Scroll panel into view on select
    useEffect(() => {
        if (selected && panelRef.current) {
            setTimeout(() => {
                panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 50);
        }
    }, [selected]);

    // ── Sync map fill when selected changes ───────────────────────────────────
    const syncMapFill = (nextSelected: DistrictKey | null) => {
        if (!svgRef.current) return;
        d3.select(svgRef.current)
            .selectAll<SVGPathElement, any>('path[data-county]')
            .attr('fill', function (this: SVGPathElement) {
                const name = this.getAttribute('data-county') ?? '';
                if (!SERVED.has(name)) return '#e5e7eb';
                const dist = DISTRICT_MAP[name] as DistrictKey;
                if (!dist) return '#1B4F8A';
                if (nextSelected && dist !== nextSelected) return DISTRICT_COLORS[dist] + '55';
                return DISTRICT_COLORS[dist];
            })
            .attr('fill-opacity', function (this: SVGPathElement) {
                const name = this.getAttribute('data-county') ?? '';
                if (!SERVED.has(name)) return 0.4;
                const dist = DISTRICT_MAP[name] as DistrictKey;
                if (nextSelected && dist !== nextSelected) return 0.3;
                return 0.8;
            })
            .attr('stroke-width', function (this: SVGPathElement) {
                const name = this.getAttribute('data-county') ?? '';
                const dist = DISTRICT_MAP[name] as DistrictKey;
                return nextSelected && dist === nextSelected ? 1.2 : 0.4;
            });
    };

    // Single source of truth for "select a district" behavior, used by the
    // map, the legend, and the sidebar so they can't drift out of sync.
    const handleSelectDistrict = (dist: DistrictKey) => {
        setSelected((prev) => {
            const next = prev === dist ? null : dist;
            syncMapFill(next);
            return next;
        });
    };

    // ── Draw map ──────────────────────────────────────────────────────────────
    useEffect(() => {
        const drawMap = async () => {
            const res = await fetch('https://cdn.jsdelivr.net/npm/us-atlas@3/counties-10m.json');
            const us  = await res.json();

            if (!us?.objects?.counties) return;

            const allCounties = topojson.feature(us as any, (us as any).objects.counties) as any;
            const flCounties  = allCounties.features.filter((d: any) =>
                String(d.id).startsWith('12')
            );

            const svg = d3.select(svgRef.current);
            svg.selectAll('*').remove();

            const proj = d3.geoMercator().fitSize([460, 500], {
                type: 'FeatureCollection',
                features: flCounties,
            } as any);
            const path = d3.geoPath().projection(proj);

            const getName = (d: any): string => FL_FIPS[String(d.id)] ?? '';

            svg.selectAll('path')
                .data(flCounties)
                .join('path')
                .attr('d', path as any)
                .attr('data-county', (d: any) => getName(d))
                .attr('fill', (d: any) => {
                    const name = getName(d);
                    if (!SERVED.has(name)) return '#e5e7eb';
                    return DISTRICT_COLORS[DISTRICT_MAP[name]] ?? '#1B4F8A';
                })
                .attr('fill-opacity', (d: any) => SERVED.has(getName(d)) ? 0.75 : 0.45)
                .attr('stroke', '#d1d5db')
                .attr('stroke-width', (d: any) => SERVED.has(getName(d)) ? 0.8 : 0.4)
                .style('cursor', (d: any) => SERVED.has(getName(d)) ? 'pointer' : 'default')
                .style('transition', 'fill-opacity 0.2s ease, stroke-width 0.2s ease')
                .on('mouseenter', function (event: MouseEvent, d: any) {
                    const name = getName(d);
                    if (!name) return;
                    const dist = DISTRICT_MAP[name] as DistrictKey | undefined;
                    if (dist) setHovered(dist);

                    const tooltip = tooltipRef.current;
                    if (!tooltip) return;
                    tooltip.style.opacity = '1';
                    tooltip.style.left    = event.offsetX + 12 + 'px';
                    tooltip.style.top     = event.offsetY - 38 + 'px';
                    tooltip.innerHTML = `
                        <strong style="font-size:13px">${name} County</strong>
                        ${SERVED.has(name) && dist
                        ? `<br/><span style="color:${DISTRICT_COLORS[dist]};font-weight:600;font-size:11px">${dist} District</span>
                               <br/><span style="color:#6b7280;font-size:11px">${COUNTIES_BY_DISTRICT[dist].length} counties in district</span>`
                        : `<br/><span style="color:#9ca3af;font-size:11px">Outside conference</span>`
                    }
                    `;
                })
                .on('mouseleave', function () {
                    setHovered(null);
                    if (tooltipRef.current) tooltipRef.current.style.opacity = '0';
                })
                .on('click', (_event: MouseEvent, d: any) => {
                    const name = getName(d);
                    if (!SERVED.has(name)) return;
                    const dist = DISTRICT_MAP[name] as DistrictKey | undefined;
                    if (!dist) return;
                    handleSelectDistrict(dist);
                });
        };

        drawMap();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ─── Render ───────────────────────────────────────────────────────────────
    const districts = Object.keys(DISTRICT_COLORS) as DistrictKey[];

    return (
        <section className="max-w-7xl mx-auto px-6 py-24">

            {/* Header */}
            <div className="text-center mb-12">
                <h2 className="text-4xl text-primary mb-3">
                    Serving AME Churches Across North &amp; Northeast Florida
                </h2>
                <p className="text-xl text-gray-600">17 Counties · 3 Districts · United in Faith and Service</p>
            </div>

            {/* Map + Content row */}
            <div className="grid md:grid-cols-2 gap-12 items-start">

                {/* Map */}
                <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200 relative">
                    <div
                        ref={tooltipRef}
                        style={{ opacity: 0, transition: 'opacity 0.15s', position: 'absolute', zIndex: 10 }}
                        className="bg-white border border-gray-200 rounded-lg px-3 py-2 pointer-events-none max-w-[200px] shadow-sm"
                    />
                    <svg ref={svgRef} width="100%" viewBox="0 0 460 500" />

                    {/* District legend */}
                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
                        {districts.map((dist) => (
                            <button
                                key={dist}
                                onClick={() => handleSelectDistrict(dist)}
                                onMouseEnter={() => setHovered(dist)}
                                onMouseLeave={() => setHovered(null)}
                                aria-pressed={selected === dist}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: '2px 6px',
                                    borderRadius: '6px',
                                    backgroundColor: selected === dist
                                        ? DISTRICT_COLORS[dist] + '18'
                                        : 'transparent',
                                    outline: selected === dist
                                        ? `1.5px solid ${DISTRICT_COLORS[dist]}55`
                                        : '1.5px solid transparent',
                                    transition: 'all 0.15s ease',
                                }}
                            >
                                <div
                                    className="w-3 h-3 rounded-sm flex-shrink-0"
                                    style={{ backgroundColor: DISTRICT_COLORS[dist] }}
                                />
                                <span style={{ color: selected === dist ? DISTRICT_COLORS[dist] : '#4b5563', fontWeight: selected === dist ? 600 : 400 }}>
                                    {dist}
                                </span>
                            </button>
                        ))}
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-sm bg-gray-200" />
                            <span>Other counties</span>
                        </div>
                    </div>
                </div>

                {/* Right column */}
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

                    {/* District selector buttons */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 mb-2">
                            <MapPin className="h-5 w-5 text-primary" />
                            <h3 className="font-semibold text-primary">Three Active Districts — select to explore:</h3>
                        </div>
                        {districts.map((dist) => {
                            const isActive = selected === dist || hovered === dist;
                            return (
                                <button
                                    key={dist}
                                    onClick={() => handleSelectDistrict(dist)}
                                    onMouseEnter={() => setHovered(dist)}
                                    onMouseLeave={() => setHovered(null)}
                                    aria-pressed={selected === dist}
                                    style={{
                                        width: '100%',
                                        textAlign: 'left',
                                        padding: '14px 16px',
                                        borderRadius: '12px',
                                        border: `1.5px solid ${isActive ? DISTRICT_COLORS[dist] : '#e5e7eb'}`,
                                        backgroundColor: isActive ? DISTRICT_COLORS[dist] + '12' : '#f9fafb',
                                        cursor: 'pointer',
                                        transition: 'all 0.18s ease',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: '10px',
                                            height: '10px',
                                            borderRadius: '50%',
                                            backgroundColor: DISTRICT_COLORS[dist],
                                            flexShrink: 0,
                                            boxShadow: isActive ? `0 0 0 3px ${DISTRICT_COLORS[dist]}30` : 'none',
                                            transition: 'box-shadow 0.18s ease',
                                        }}
                                    />
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontWeight: 600, color: isActive ? DISTRICT_COLORS[dist] : '#111827', fontSize: '14px', marginBottom: '2px' }}>
                                            {dist} District
                                        </p>
                                        <p style={{ fontSize: '12px', color: '#6b7280' }}>
                                            {COUNTIES_BY_DISTRICT[dist].length} counties
                                            {selected === dist ? ' — click to collapse' : ' — click to explore'}
                                        </p>
                                    </div>
                                    <span style={{ color: isActive ? DISTRICT_COLORS[dist] : '#9ca3af', fontSize: '18px', transition: 'transform 0.2s ease', transform: selected === dist ? 'rotate(90deg)' : 'rotate(0deg)' }}>
                                        ›
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* ── District Detail Panel ─────────────────────────────────────────── */}
            <div
                ref={panelRef}
                style={{
                    maxHeight: selected ? '500px' : '0px',
                    overflow: 'hidden',
                    transition: 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    marginTop: selected ? '20px' : '0',
                }}
            >
                {selected && (
                    <div style={{
                        backgroundColor: DISTRICT_COLORS[selected] + '0D',
                        border: `1px solid ${DISTRICT_COLORS[selected]}40`,
                        borderRadius: '16px',
                        padding: '28px',
                    }}>
                        {/* Panel header */}
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                            <div>
                                <h3 style={{ color: DISTRICT_COLORS[selected], fontWeight: 700, fontSize: '20px', marginBottom: '4px' }}>
                                    {selected} District
                                </h3>
                                <p style={{ color: '#6b7280', fontSize: '13px' }}>
                                    {DISTRICT_INFO[selected].presiding}
                                </p>
                            </div>
                            <button
                                onClick={() => {
                                    setSelected(null);
                                    syncMapFill(null);
                                }}
                                style={{
                                    background: 'rgba(0,0,0,0.05)',
                                    border: '1px solid rgba(0,0,0,0.1)',
                                    borderRadius: '9999px',
                                    color: '#6b7280',
                                    fontSize: '12px',
                                    padding: '6px 14px',
                                    cursor: 'pointer',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                ✕ Close
                            </button>
                        </div>

                        {/* Description */}
                        <p style={{ color: '#374151', fontSize: '14px', lineHeight: '1.65', marginBottom: '20px', maxWidth: '640px' }}>
                            {DISTRICT_INFO[selected].description}
                        </p>

                        {/* County grid */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                            gap: '10px',
                        }}>
                            {COUNTIES_BY_DISTRICT[selected].map((county) => (
                                <div
                                    key={county}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        backgroundColor: 'white',
                                        border: `1px solid ${DISTRICT_COLORS[selected]}30`,
                                        borderRadius: '10px',
                                        padding: '10px 14px',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: '8px',
                                            height: '8px',
                                            borderRadius: '50%',
                                            backgroundColor: DISTRICT_COLORS[selected],
                                            flexShrink: 0,
                                        }}
                                    />
                                    <div>
                                        <p style={{ fontWeight: 600, color: '#111827', fontSize: '13px', lineHeight: '1.2' }}>
                                            {county}
                                        </p>
                                        <p style={{ color: '#9ca3af', fontSize: '11px' }}>County</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* ── Stats bar ─────────────────────────────────────────────────────── */}
            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '40px',
                marginTop: '48px',
                paddingTop: '32px',
                borderTop: '1px solid #e5e7eb',
            }}>
                {[
                    { value: '17',  label: 'Counties Served'   },
                    { value: '3',   label: 'P.E. Districts'    },
                    { value: '500+',label: 'Lay Members'       },
                    { value: '11th',label: 'Episcopal District' },
                ].map((stat) => (
                    <div key={stat.label} className="text-center">
                        <p className="text-primary" style={{ fontSize: '28px', fontWeight: 700, lineHeight: 1 }}>
                            {stat.value}
                        </p>
                        <p style={{ color: '#6b7280', fontSize: '12px', marginTop: '4px', letterSpacing: '0.4px' }}>
                            {stat.label}
                        </p>
                    </div>
                ))}
            </div>

        </section>
    );
}