import { Button } from "./ui/button";
import { Menu, ChevronDown } from "lucide-react";
import eclLogo from "../assets/ECLLogo.png"; // Local asset path preferred
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useState } from "react";


export function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [aboutOpen, setAboutOpen] = useState(false);
    const [districtOpen, setDistrictOpen] = useState(false);



    return (
        <>
        <header className="bg-white border-b shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">

                    {/* Logo & Branding */}
                    <Link to="/" className="flex items-center space-x-3 hover:opacity-90 transition-opacity">
                        <img
                            src={eclLogo}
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
                        <Link to="/" className="text-xl font-medium text-gray-700 hover:text-primary transition-colors">
                            Home
                        </Link>

                        {/* About Dropdown */}
                        <DropdownMenu>
                            <DropdownMenuTrigger className="flex items-center gap-1 text-xl font-medium text-gray-700 hover:text-primary transition-colors outline-none">
                                About Us <ChevronDown className="h-4 w-4 text-gray-500" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-48">
                                <DropdownMenuItem asChild>
                                    <Link to="/about">Beliefs of AME Church</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link to="/mission">Lay Mission</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link to="/constitution"> East Conference Constitution</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link to="/churchnearyou">Our Churches</Link>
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
                                    <Link to="/AllDistricts">View All Districts</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link to="/AlachuaCentral">Alachua-Central District</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link to="/SuwanneeNorth">Suwannee-North District</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link to="/South">South District</Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {/* HashLinks for the Landing Page sections */}
                        {["Officers", "Services", "Events", "Contact"].map((item) => (
                            <HashLink
                                key={item}
                                smooth
                                to={`/#${item.toLowerCase()}`}
                                className="text-xl font-medium text-gray-700 hover:text-primary transition-colors"
                            >
                                {item}
                            </HashLink>
                        ))}
                    </nav>

                    {/* Action Buttons */}
                    <div className="hidden md:flex items-center space-x-3">
                        <Button variant="outline" size="sm">Join Us</Button>
                        <Button size="sm">Donate</Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <Button variant="ghost"
                            size="icon"
                            className="md:hidden"
                            onClick={() => setMobileOpen(!mobileOpen)}>
                        <Menu className="h-6 w-6" />
                    </Button>
                </div>
            </div>
            {mobileOpen && (
                <div className="md:hidden mt-4 space-y-4 pb-4 border-t pt-4">

                    {/* Home */}
                    <Link
                        to="/"
                        onClick={() => setMobileOpen(false)}
                        className="block text-lg text-gray-700"
                    >
                        Home
                    </Link>

                    {/* About Accordion */}
                    <button
                        onClick={() => setAboutOpen(!aboutOpen)}
                        className="flex justify-between items-center w-full text-lg text-gray-700"
                    >
                        About Us
                        <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                                aboutOpen ? "rotate-180" : ""
                            }`}
                        />
                    </button>

                    {aboutOpen && (
                        <div className="pl-4 space-y-2">
                            <Link to="/about" onClick={() => setMobileOpen(false)} className="block text-gray-600">
                                Beliefs of AME Church
                            </Link>
                            <Link to="/mission" onClick={() => setMobileOpen(false)} className="block text-gray-600">
                                Lay Mission
                            </Link>
                            <Link to="/constitution" onClick={() => setMobileOpen(false)} className="block text-gray-600">
                                East Conference Constitution
                            </Link>
                            <Link to="/churchnearyou" onClick={() => setMobileOpen(false)} className="block text-gray-600">
                                Our Churches
                            </Link>
                        </div>
                    )}

                    {/* Districts Accordion */}
                    <button
                        onClick={() => setDistrictOpen(!districtOpen)}
                        className="flex justify-between items-center w-full text-lg text-gray-700"
                    >
                        Districts
                        <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                                districtOpen ? "rotate-180" : ""
                            }`}
                        />
                    </button>

                    {districtOpen && (
                        <div className="pl-4 space-y-2">
                            <Link to="/AllDistricts" onClick={() => setMobileOpen(false)} className="block text-gray-600">
                                View All Districts
                            </Link>
                            <Link to="/AlachuaCentral" onClick={() => setMobileOpen(false)} className="block text-gray-600">
                                Alachua-Central District
                            </Link>
                            <Link to="/SuwanneeNorth" onClick={() => setMobileOpen(false)} className="block text-gray-600">
                                Suwannee-North District
                            </Link>
                            <Link to="/South" onClick={() => setMobileOpen(false)} className="block text-gray-600">
                                South District
                            </Link>
                        </div>
                    )}

                    {/* Contact */}
                    <Link
                        to="/contact"
                        onClick={() => setMobileOpen(false)}
                        className="block text-lg text-gray-700"
                    >
                        Contact
                    </Link>

                    <div className="flex gap-3 pt-2">
                        <Button size="sm" className="w-full">Join Us</Button>
                        <Button size="sm" className="w-full">Donate</Button>
                    </div>
                </div>
            )}
        </header>
            </>

    );
}