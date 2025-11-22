import { Button } from "./ui/button";
import { Menu } from "lucide-react";
import eclLogo from "../assets/ECLLogo.png";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src={eclLogo} 
              alt="East Conference Lay Organization Logo" 
              className="w-12 h-12 object-contain"
            />
            <div>
              <h1 className="text-lg font-semibold text-gray-900">East Conference Lay Organization</h1>
              <p className="text-sm text-gray-600">11th Episcopal District - AME Church</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary transition-colors">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-primary transition-colors">About</Link>
              <HashLink smooth to="/#officers" className="text-gray-700 hover:text-primary transition-colors">Officers</HashLink>
            <HashLink smooth to="/#services" className="text-gray-700 hover:text-primary transition-colors">Services</HashLink>
            <HashLink smooth to="/#events" className="text-gray-700 hover:text-primary transition-colors">Events</HashLink>
            <HashLink smooth to="/#contact" className="text-gray-700 hover:text-primary transition-colors">Contact</HashLink>
              <Link to="/constitution" className="text-gray-700 hover:text-primary transition-colors">Constitution</Link>
              <Link to="/Mission" className="text-gray-700 hover:text-primary transition-colors">Mission</Link>
              <Link to= "/ChurchNearYou" className="text-gray-700 hover:text-primary transition-colors">Our Churches</Link>
          </nav>
          
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline">Join Us</Button>
            <Button>Donate</Button>
          </div>
          
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}