import { Button } from "./ui/button";
import { Menu } from "lucide-react";
import eclLogo from "figma:asset/6e93e96bcbb21569ce315b476c8ee9686593892a.png";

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
            <a href="#home" className="text-gray-700 hover:text-primary transition-colors">Home</a>
            <a href="#about" className="text-gray-700 hover:text-primary transition-colors">About</a>
            <a href="#officers" className="text-gray-700 hover:text-primary transition-colors">Officers</a>
            <a href="#services" className="text-gray-700 hover:text-primary transition-colors">Services</a>
            <a href="#events" className="text-gray-700 hover:text-primary transition-colors">Events</a>
            <a href="#contact" className="text-gray-700 hover:text-primary transition-colors">Contact</a>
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