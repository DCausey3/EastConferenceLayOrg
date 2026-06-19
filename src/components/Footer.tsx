'use client';
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img
                  src="/ECLLogo.png"
                alt="East Conference Lay Organization Logo" 
                className="w-12 h-12 object-contain bg-white rounded-full p-1"
              />
              <div>
                <h3 className="text-lg font-semibold">East Conference Lay Organization</h3>
                <p className="text-gray-400 text-sm">11th Episcopal District - AME Church</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Division of the African Methodist Episcopal Church's 11th Episcopal District.
              Building stronger communities through faith, fellowship, and service as we grow 
              together in our spiritual journey and make a positive impact in the world.
            </p>
            {/*<div className="flex space-x-4">*/}
            {/*  <a href="#" className="text-gray-400 hover:text-primary transition-colors">*/}
            {/*    <Facebook className="h-5 w-5" />*/}
            {/*  </a>*/}
            {/*  <a href="#" className="text-gray-400 hover:text-primary transition-colors">*/}
            {/*    <Twitter className="h-5 w-5" />*/}
            {/*  </a>*/}
            {/*  <a href="#" className="text-gray-400 hover:text-primary transition-colors">*/}
            {/*    <Instagram className="h-5 w-5" />*/}
            {/*  </a>*/}
            {/*  <a href="#" className="text-gray-400 hover:text-primary transition-colors">*/}
            {/*    <Youtube className="h-5 w-5" />*/}
            {/*  </a>*/}
            {/*</div>*/}
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/#home" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/#meetings" className="text-gray-400 hover:text-white transition-colors">Meetings</Link></li>
              <li><Link href="/#events" className="text-gray-400 hover:text-white transition-colors">Events</Link></li>
              <li><Link href="/#contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          {/*<div>*/}
          {/*  <h4 className="font-semibold mb-4">Resources</h4>*/}
          {/*  <ul className="space-y-2">*/}
          {/*    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Prayer Requests</a></li>*/}
          {/*    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Online Giving</a></li>*/}
          {/*    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Newsletter</a></li>*/}
          {/*    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Community Support</a></li>*/}
          {/*    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Volunteer</a></li>*/}
          {/*  </ul>*/}
          {/*</div>*/}
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2026 East Conference Lay Organization - 11th Episcopal District AME Church. All rights reserved.
            </p>
            <div className="flex items-center space-x-1 text-gray-400 text-sm mt-4 md:mt-0">
                <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.9rem',
                    color: '#6b7280',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                }}>
                    <span>&copy; {new Date().getFullYear()} East Conference Lay Organization — AME Church. All rights reserved.</span>
                    <span style={{ color: '#1B365D', fontWeight: 700 }}>Causeyinnovations</span>
                    <span style={{ color: '#e5e7eb' }}>|</span>
                    <span>Built by</span>
                    <a
                        href="https://causeyinnovations.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            color: '#D4AF37',
                            textDecoration: 'none',
                            fontWeight: 600,
                            transition: 'color 0.2s ease'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.color = '#B8941F'}
                        onMouseOut={(e) => e.currentTarget.style.color = '#D4AF37'}
                    >
                        CauseyInnovations
                    </a>
                </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}