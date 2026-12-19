'use client';
import { Button } from "./ui/button";
import { Menu, ChevronDown, X } from "lucide-react";
import Link from "next/link";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useEffect, useState } from "react";

export function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [aboutOpen, setAboutOpen] = useState(false);
    const [districtOpen, setDistrictOpen] = useState(false);
    const [resourcesOpen, setResourcesOpen] = useState(false);
    const [exploreOpen, setExploreOpen] = useState(false);
    const [homeUrl, setHomeUrl] = useState('/');
    const [isSubdomain, setIsSubdomain] = useState(false);

    const districtBase = isSubdomain ? 'https://eastconferencelay.org' : '';

    const closeMenu = () => setMobileOpen(false);

    useEffect(() => {
        const hostname = window.location.hostname;
        const parts = hostname.split('.');
        const subdomain = parts[0];
        const isOnSubdomain =
            parts.length > 2 &&
            subdomain !== 'www' &&
            hostname.includes('eastconferencelay.org');

        if (isOnSubdomain) {
            setHomeUrl('https://eastconferencelay.org');
            setIsSubdomain(true);
        }
    }, []);

    // Close the mobile menu if the window is resized to desktop width
    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth >= 768) setMobileOpen(false);
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    // Prevent the page from scrolling behind the open menu
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const stripeDonationLink = "https://donate.stripe.com/dRm00jbAQdgp4A61Kv2Ji00";

    const handleDonateClick = () => {
        window.open(stripeDonationLink, '_blank', 'noopener,noreferrer');
    };

    return (
        <>
            <header className="bg-white border-b shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">

                        {/* Logo & Branding */}
                        <Link href={homeUrl} className="flex items-center space-x-3 hover:opacity-90 transition-opacity">
                            <img
                                src="/ECLLogo.png"
                                alt="East Conference Lay Organization Logo"
                                className="w-12 h-12 object-contain"
                            />
                            <div>
                                <h1 className="text-lg font-bold text-gray-900 leading-tight">
                                    East Conference Lay
                                </h1>
                                <p className="text-xs text-gray-600">
                                    11th Episcopal District - AME Church
                                </p>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center space-x-8">

                            {/* Single Home link — subdomain aware */}
                            <Link
                                href={isSubdomain ? homeUrl : '/#home'}
                                className="text-xl font-medium text-gray-700 hover:text-primary transition-colors"
                            >
                                Home
                            </Link>

                            {/* About Dropdown */}
                            <DropdownMenu>
                                <DropdownMenuTrigger className="flex items-center gap-1 text-xl font-medium text-gray-700 hover:text-primary transition-colors outline-none">
                                    About Us <ChevronDown className="h-4 w-4 text-gray-500" />
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start" className="w-48">
                                    <DropdownMenuItem asChild>
                                        <Link href={`${districtBase}/about`}>About AME Church</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`${districtBase}/mission`}>Lay Mission</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`${districtBase}/leadership`}>Leadership</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`${districtBase}/constitution`}>East Conference Constitution</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`${districtBase}/churchnearyou`}>Our Churches</Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {/* Districts Dropdown */}
                            <DropdownMenu>
                                <DropdownMenuTrigger className="flex items-center gap-1 text-xl font-medium text-gray-700 hover:text-primary transition-colors outline-none">
                                    Districts <ChevronDown className="h-4 w-4 text-gray-500" />
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start" className="w-52">
                                    <DropdownMenuItem asChild>
                                        <Link href={`${districtBase}/alldistricts`}>View All Districts</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`${districtBase}/alachuacentral`}>Alachua-Central District</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`${districtBase}/suwanneenorth`}>Suwannee-North District</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`${districtBase}/southdistrict`}>South District</Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {/* Resources Dropdown */}
                            <DropdownMenu>
                                <DropdownMenuTrigger className="flex items-center gap-1 text-xl font-medium text-gray-700 hover:text-primary transition-colors outline-none">
                                    Resources <ChevronDown className="h-4 w-4 text-gray-500" />
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start" className="w-52">
                                    <DropdownMenuItem asChild>
                                        <Link href={`${districtBase}/resources`}>View All Resources</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`${districtBase}/gallery`}>Gallery</Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {/* Section links — only relevant on main domain */}
                            <DropdownMenu>
                                <DropdownMenuTrigger className="flex items-center gap-1 text-xl font-medium text-gray-700 hover:text-primary transition-colors outline-none">
                                    Explore <ChevronDown className="h-4 w-4 text-gray-500" />
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start" className="w-48">
                                    {["Officers", "Meetings", "Events", "Contact"].map((item) => (
                                        <DropdownMenuItem key={item} asChild>
                                            <Link href={isSubdomain ? `${homeUrl}/#${item.toLowerCase()}` : `/#${item.toLowerCase()}`}>
                                                {item}
                                            </Link>
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </nav>

                        {/* Action Buttons */}
                        <div className="hidden md:flex items-center space-x-3">
                            <Link href={`${districtBase}/#contact`}>
                                <Button variant="outline" size="sm">Join Us</Button>
                            </Link>
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={handleDonateClick}
                                className="w-full bg-[#FFFF] hover:bg-[#1B365D] hover:text-[#FFFF] transition-all font-bold"
                            >
                                Give to ECL
                            </Button>
                        </div>

                        {/* Mobile Menu Toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden"
                            aria-label={mobileOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileOpen}
                            onClick={() => setMobileOpen(!mobileOpen)}
                        >
                            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </Button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                {mobileOpen && (
                    <>
                        {/* Backdrop: tap to close */}
                        <div
                            className="md:hidden fixed inset-0 top-[81px] bg-black/40 -z-10"
                            onClick={closeMenu}
                            aria-hidden="true"
                        />

                        {/* Panel */}
                        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t shadow-lg px-4 py-4 space-y-4 max-h-[calc(100dvh-5rem)] overflow-y-auto">

                            <Link
                                href={isSubdomain ? homeUrl : '/#home'}
                                onClick={closeMenu}
                                className="block text-lg text-gray-700"
                            >
                                Home
                            </Link>

                            {/* About Accordion */}
                            <button
                                onClick={() => setAboutOpen(!aboutOpen)}
                                aria-expanded={aboutOpen}
                                className="flex justify-between items-center w-full text-lg text-gray-700"
                            >
                                About Us
                                <ChevronDown className={`h-4 w-4 transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
                            </button>
                            {aboutOpen && (
                                <div className="pl-4 space-y-2">
                                    <Link href={`${districtBase}/about`} onClick={closeMenu} className="block text-gray-600">About AME Church</Link>
                                    <Link href={`${districtBase}/mission`} onClick={closeMenu} className="block text-gray-600">Lay Mission</Link>
                                    <Link href={`${districtBase}/leadership`} onClick={closeMenu} className="block text-gray-600">Leadership</Link>
                                    <Link href={`${districtBase}/constitution`} onClick={closeMenu} className="block text-gray-600">East Conference Constitution</Link>
                                    <Link href={`${districtBase}/churchnearyou`} onClick={closeMenu} className="block text-gray-600">Our Churches</Link>
                                </div>
                            )}

                            {/* Districts Accordion */}
                            <button
                                onClick={() => setDistrictOpen(!districtOpen)}
                                aria-expanded={districtOpen}
                                className="flex justify-between items-center w-full text-lg text-gray-700"
                            >
                                Districts
                                <ChevronDown className={`h-4 w-4 transition-transform ${districtOpen ? "rotate-180" : ""}`} />
                            </button>
                            {districtOpen && (
                                <div className="pl-4 space-y-2">
                                    <Link href={`${districtBase}/alldistricts`} onClick={closeMenu} className="block text-gray-600">View All Districts</Link>
                                    <Link href={`${districtBase}/alachuacentral`} onClick={closeMenu} className="block text-gray-600">Alachua-Central District</Link>
                                    <Link href={`${districtBase}/suwanneenorth`} onClick={closeMenu} className="block text-gray-600">Suwannee-North District</Link>
                                    <Link href={`${districtBase}/southdistrict`} onClick={closeMenu} className="block text-gray-600">South District</Link>
                                </div>
                            )}

                            {/* Resources Accordion */}
                            <button
                                onClick={() => setResourcesOpen(!resourcesOpen)}
                                aria-expanded={resourcesOpen}
                                className="flex justify-between items-center w-full text-lg text-gray-700"
                            >
                                Resources
                                <ChevronDown className={`h-4 w-4 transition-transform ${resourcesOpen ? "rotate-180" : ""}`} />
                            </button>
                            {resourcesOpen && (
                                <div className="pl-4 space-y-2">
                                    <Link href={`${districtBase}/resources`} onClick={closeMenu} className="block text-gray-600">View All Resources</Link>
                                    <Link href={`${districtBase}/gallery`} onClick={closeMenu} className="block text-gray-600">Gallery</Link>
                                </div>
                            )}

                            {/* Section links, same as desktop */}
                            <button
                                onClick={() => setExploreOpen(!exploreOpen)}
                                aria-expanded={exploreOpen}
                                className="flex justify-between items-center w-full text-lg text-gray-700"
                            >
                                Explore
                                <ChevronDown className={`h-4 w-4 transition-transform ${exploreOpen ? "rotate-180" : ""}`} />
                            </button>
                            {exploreOpen && (
                                <div className="pl-4 space-y-2">
                                    {["Officers", "Meetings", "Events", "Contact"].map((item) => (
                                        <Link
                                            key={item}
                                            href={isSubdomain ? `${homeUrl}/#${item.toLowerCase()}` : `/#${item.toLowerCase()}`}
                                            onClick={closeMenu}
                                            className="block text-gray-600"
                                        >
                                            {item}
                                        </Link>
                                    ))}
                                </div>
                            )}

                            <div className="flex flex-col items-center gap-3 pt-2">
                                <Link href={`${districtBase}/#contact`} onClick={closeMenu} className="w-full max-w-xs">
                                    <Button size="sm" variant="outline" className="w-full">Join Us</Button>
                                </Link>
                                <Button
                                    size="sm"
                                    className="w-full max-w-xs"
                                    onClick={() => { handleDonateClick(); closeMenu(); }}
                                >
                                    Give to ECL
                                </Button>
                            </div>
                        </div>
                    </>
                )}
            </header>
        </>
    );
}