import React from 'react';
import { Shield, MapPin, Phone, Mail, Lock, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#800000] text-white/80 border-t border-[#990000] pt-16 pb-12 select-none relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#d4af37] font-bold shadow-xs">
                <Shield className="w-5 h-5 text-[#d4af37]" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white">Bugema Adventist Secondary School</h3>
                <p className="text-[10px] tracking-widest text-[#d4af37] uppercase font-bold">To Excel in Service • Est. 1948</p>
              </div>
            </div>
            
            <p className="text-xs leading-relaxed text-white/80 max-w-sm">
              A premier Seventh-day Adventist co-educational boarding and day secondary school in Uganda providing holistic Christian education that nurtures the mental, physical, social, and spiritual powers of scholars.
            </p>

            <div className="pt-2 flex items-center space-x-3 text-xs text-white">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#d4af37] font-medium">UNEB Center No. U0053</span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/90">SDA Education System</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#d4af37] tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About Us & History</button></li>
              <li><button onClick={() => onNavigate('academics')} className="hover:text-white transition-colors">O-Level & A-Level</button></li>
              <li><button onClick={() => onNavigate('admissions')} className="hover:text-white transition-colors">Admissions & Fees</button></li>
              <li><button onClick={() => onNavigate('student-life')} className="hover:text-white transition-colors">Boarding & Hostel Life</button></li>
              <li><button onClick={() => onNavigate('gallery')} className="hover:text-white transition-colors">Campus Photo Gallery</button></li>
              <li><button onClick={() => onNavigate('news')} className="hover:text-white transition-colors">News & Events</button></li>
            </ul>
          </div>

          {/* Resources & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#d4af37] tracking-wider uppercase">Resources</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => onNavigate('downloads')} className="hover:text-white transition-colors">Download Center</button></li>
              <li><button onClick={() => onNavigate('faq')} className="hover:text-white transition-colors">Frequently Asked Questions</button></li>
              <li><button onClick={() => onNavigate('privacy-policy')} className="hover:text-white transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => onNavigate('terms')} className="hover:text-white transition-colors">Terms of Service</button></li>
              <li>
                <button 
                  onClick={() => onNavigate('admin')} 
                  className="flex items-center space-x-1.5 text-[#d4af37] font-semibold hover:text-white pt-1"
                >
                  <Lock className="w-3 h-3" />
                  <span>Admin CMS Panel</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#d4af37] tracking-wider uppercase">Contact Campus</h4>
            <ul className="space-y-2.5 text-xs text-white/90">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Bugema, Luweero District, 32km Gayaza-Zirobwe Road, Uganda</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                <a href="tel:+256392700100" className="hover:text-white">+256 392 700 100</a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
                <a href="mailto:info@bugema-adventist.ac.ug" className="hover:text-white">info@bugema-adventist.ac.ug</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/60 gap-4">
          <p>© {new Date().getFullYear()} Bugema Adventist Secondary School. All rights reserved.</p>
          
          <div className="flex items-center space-x-6">
            <button onClick={() => onNavigate('privacy-policy')} className="hover:text-white">Privacy Policy</button>
            <button onClick={() => onNavigate('terms')} className="hover:text-white">Terms</button>
            <button 
              onClick={scrollToTop} 
              className="p-2 rounded-full bg-white/10 text-white hover:text-[#d4af37] hover:bg-white/20 transition-colors"
              title="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
