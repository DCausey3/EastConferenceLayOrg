'use client';
import { useState } from 'react';
import { MapPin, Search, Clock, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { suwanneeNorthChurches, alachuaCentralChurches, southChurches, type Church } from '../data/churches';

// ─── Types ────────────────────────────────────────────────────────────────────
type DistrictKey = 'Suwannee-North' | 'Alachua-Central' | 'South';


// ─── District config ──────────────────────────────────────────────────────────
const DISTRICT_META: Record<DistrictKey, {
    label: string;
    color: string;
    bg: string;
    badge: string;
    link: string;
    president: string;
    region: string;
}> = {
    'Suwannee-North': {
        label:     'Suwannee–North District',
        color:     '#8B4513',
        bg:        '#8B451308',
        badge:     'bg-[#8B4513] text-white',
        link:      '/suwanneenorth',
        president: 'District President',
        region:    'Columbia, Hamilton, Lafayette, Suwannee & surrounding counties',
    },
    'Alachua-Central': {
        label:     'Alachua–Central District',
        color:     '#1B4F8A',
        bg:        '#1B4F8A08',
        badge:     'bg-[#1B4F8A] text-white',
        link:      '/alachuacentral',
        president: 'District President',
        region:    'Alachua, Bradford, Gilchrist, Levy & Union counties',
    },
    'South': {
        label:     'South District',
        color:     '#2D7A4F',
        bg:        '#2D7A4F08',
        badge:     'bg-[#2D7A4F] text-white',
        link:      '/southdistrict',
        president: 'District President',
        region:    'Clay, Duval, Flagler, Nassau, Putnam & St. Johns counties',
    },
};

const DISTRICTS = Object.keys(DISTRICT_META) as DistrictKey[];



const ALL_CHURCHES: Record<DistrictKey, Church[]> = {
    'Suwannee-North':  suwanneeNorthChurches,
    'Alachua-Central': alachuaCentralChurches,
    'South':           southChurches,
};

const TOTAL = Object.values(ALL_CHURCHES).reduce((s, arr) => s + arr.length, 0);

// ─── Component ────────────────────────────────────────────────────────────────
export function EastConferenceChurchs() {
    const [search,   setSearch]   = useState('');
    const [district, setDistrict] = useState<DistrictKey | 'All'>('All');

    const q = search.toLowerCase();

    const filtered = DISTRICTS.flatMap((dk) =>
        ALL_CHURCHES[dk]
            .filter((c) => {
                const matchDist = district === 'All' || district === dk;
                const matchQ    = !q
                    || c.title.toLowerCase().includes(q)
                    || c.location.toLowerCase().includes(q)
                    || (c.pastor ?? '').toLowerCase().includes(q);
                return matchDist && matchQ;
            })
            .map((c) => ({ ...c, districtKey: dk }))
    );

    const grouped = DISTRICTS
        .map((dk) => ({ dk, churches: filtered.filter((c) => c.districtKey === dk) }))
        .filter((g) => g.churches.length > 0);

    return (
        <section className="py-20 bg-[#F8FAFC]">
            <div className="container mx-auto px-6">

                {/* ── Hero ─────────────────────────────────────────────────────── */}
                <div className="relative bg-[#1B365D] rounded-3xl p-12 mb-16 overflow-hidden shadow-2xl">
                    <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-white/5 rounded-full" />
                    <div className="absolute bottom-[-10%] left-[-5%] w-48 h-48 bg-[#D4AF37]/10 rounded-full" />
                    <div className="relative z-10 max-w-2xl">
                        <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                            Find Your Spiritual Home
                        </h1>
                        <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                            The East Conference is home to vibrant AME congregations across North and Central Florida.
                            Select a district below to find service times, locations, and leadership.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <span className="px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white text-sm">📍 3 Districts</span>
                            <span className="px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white text-sm">⛪️ {TOTAL}+ Churches</span>
                            <span className="px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white text-sm">🗺️ 17 Counties</span>
                        </div>
                    </div>
                </div>

                {/* ── Stats row ────────────────────────────────────────────────── */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                    {[
                        { value: `${TOTAL}+`,  label: 'Congregations'     },
                        { value: '3',           label: 'Districts'         },
                        { value: '17',          label: 'Counties Served'   },
                        { value: '11th',        label: 'Episcopal District'},
                    ].map(({ value, label }) => (
                        <div key={label} className="bg-white rounded-2xl shadow-sm p-6 text-center border border-gray-100">
                            <p className="text-4xl font-bold text-[#D4AF37] mb-1">{value}</p>
                            <p className="text-sm font-semibold text-[#1B365D] uppercase tracking-wide">{label}</p>
                        </div>
                    ))}
                </div>

                {/* ── District leadership cards ─────────────────────────────────── */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-[#1B365D] mb-6">Our Three Districts</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {DISTRICTS.map((dk) => {
                            const meta = DISTRICT_META[dk];
                            const count = ALL_CHURCHES[dk].length;
                            const isActive = district === dk;
                            return (
                                <button
                                    key={dk}
                                    onClick={() => setDistrict((prev) => prev === dk ? 'All' : dk)}
                                    style={{
                                        borderTop: `4px solid ${meta.color}`,
                                        outline: isActive ? `2px solid ${meta.color}` : 'none',
                                        outlineOffset: '2px',
                                    }}
                                    className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all text-left overflow-hidden"
                                >
                                    <div className="p-6">
                                        <p className="text-xs uppercase tracking-widest font-bold mb-1" style={{ color: meta.color }}>
                                            {count} churches
                                        </p>
                                        <h3 className="text-lg font-bold text-[#1B365D] mb-2">{meta.label}</h3>
                                        <p className="text-sm text-gray-500 leading-relaxed">{meta.region}</p>
                                        <p className="text-xs mt-3 font-medium" style={{ color: meta.color }}>
                                            {isActive ? '✓ Filtering active — click to clear' : 'Click to filter →'}
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* ── Search + filter tabs ──────────────────────────────────────── */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
                    <div className="relative mb-4">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by church name, city, or pastor…"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1B365D] transition-colors"
                        />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {(['All', ...DISTRICTS] as const).map((dk) => {
                            const isAll = dk === 'All';
                            const active = district === dk;
                            const color = isAll ? '#1B365D' : DISTRICT_META[dk].color;
                            return (
                                <button
                                    key={dk}
                                    onClick={() => setDistrict(dk)}
                                    style={active ? { backgroundColor: color, color: '#fff', borderColor: color } : {}}
                                    className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                                        active ? '' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                                    }`}
                                >
                                    {isAll ? 'All Districts' : DISTRICT_META[dk].label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Results count */}
                <p className="text-sm text-gray-500 mb-8">
                    Showing <span className="font-bold text-[#1B365D]">{filtered.length}</span> of{' '}
                    <span className="font-bold text-[#1B365D]">{TOTAL}</span> churches
                </p>

                {/* ── Church grid grouped by district ───────────────────────────── */}
                {grouped.length > 0 ? (
                    <div className="space-y-16">
                        {grouped.map(({ dk, churches: dChurches }) => {
                            const meta = DISTRICT_META[dk];
                            return (
                                <div key={dk} id={`district-${dk}`}>
                                    {/* District header */}
                                    <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b pb-5"
                                         style={{ borderColor: meta.color + '40' }}>
                                        <div>
                                            <h2 className="text-2xl font-bold mb-1" style={{ color: '#1B365D' }}>
                                                {meta.label}
                                            </h2>
                                            <p className="text-sm text-gray-500 italic">
                                                Serving {dChurches.length} congregation{dChurches.length !== 1 ? 's' : ''}
                                            </p>
                                        </div>
                                        <Link
                                            href={meta.link}
                                            className="text-sm font-semibold mt-4 md:mt-0 hover:underline"
                                            style={{ color: meta.color }}
                                        >
                                            View District Details →
                                        </Link>
                                    </div>

                                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                                        {dChurches.map((church, i) => (
                                            <ChurchCard key={i} church={church} color={meta.color} />
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm p-16 text-center border border-gray-100">
                        <p className="text-lg text-gray-500">No churches found.</p>
                        <button
                            onClick={() => { setSearch(''); setDistrict('All'); }}
                            className="mt-4 text-sm text-[#1B365D] underline"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}

// ─── Church card ──────────────────────────────────────────────────────────────
function ChurchCard({ church, color }: { church: Church & { districtKey?: DistrictKey }; color: string }) {
    const serviceTime = church.serviceTime ?? church.time;
    const hasTBD = serviceTime === 'Sun: TBD';

    return (
        <div className="group flex flex-col bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100">
            {/* Color bar */}
            <div className="h-1.5 transition-colors" style={{ backgroundColor: color }} />

            <div className="flex flex-col flex-1 p-5 gap-3">
                {/* Pastor */}
                {church.pastor && church.pastor !== 'TBD' && (
                    <p className="text-[10px] uppercase tracking-widest font-bold" style={{ color }}>
                        {church.pastor}
                    </p>
                )}

                {/* Name */}
                <h3 className="text-base font-bold text-[#1B365D] leading-snug">{church.title}</h3>

                {/* Location */}
                <div className="flex items-start gap-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color }} />
                    <span>{church.location || 'Address coming soon'}</span>
                </div>

                {/* Service time + Bible study */}
                {!hasTBD && serviceTime && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="h-4 w-4 flex-shrink-0" style={{ color }} />
                        <span>{serviceTime}</span>
                    </div>
                )}
                {church.bibleStudy && church.bibleStudy !== 'Wed: TBD' && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <BookOpen className="h-4 w-4 flex-shrink-0" style={{ color }} />
                        <span>Bible Study: {church.bibleStudy}</span>
                    </div>
                )}

                {/* Spacer */}
                <div className="flex-1" />

                {/* Actions */}
                <div className="flex gap-2 pt-1">
                    {church.location && church.location !== 'Callahan, FL' && (
                        <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(church.title + ' ' + church.location)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 text-center py-2 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-80"
                            style={{ backgroundColor: color }}
                        >
                            Directions
                        </a>
                    )}
                    {church.website && church.website.trim() && (
                        <a
                            href={church.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 text-center py-2 rounded-lg text-xs font-semibold border transition-all hover:text-white"
                            style={{ borderColor: color, color, ['--hover-bg' as string]: color } as React.CSSProperties}
                            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = color; e.currentTarget.style.color = '#fff'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = ''; e.currentTarget.style.color = color; }}
                        >
                            Website
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}