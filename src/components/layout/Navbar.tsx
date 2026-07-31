import React, { useState, useEffect } from 'react';
import { Search, Menu, X, ChevronDown, GraduationCap, Shield, Sparkles } from 'lucide-react';
import { MegaMenu } from './MegaMenu';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaTab, setActiveMegaTab] = useState<'academics' | 'admissions' | 'student-life' | 'about' | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us', mega: 'about' as const },
    { id: 'academics', label: 'Academics', mega: 'academics' as const },
    { id: 'admissions', label: 'Admissions', mega: 'admissions' as const },
    { id: 'student-life', label: 'Student Life', mega: 'student-life' as const },
    { id: 'gallery', label: 'Gallery' },
    { id: 'news', label: 'News & Events' },
    { id: 'downloads', label: 'Downloads' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#fdfcf8]/95 backdrop-blur-md shadow-sm border-b border-[#e5e5e0] text-[#1a1a1a] py-3' 
        : 'bg-[#fdfcf8] text-[#1a1a1a] py-4 border-b border-[#e5e5e0]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* School Brand / Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-3 text-left group"
          >
            <div className="w-10 h-10 rounded-full bg-[#800000] flex items-center justify-center text-white font-black shadow-md group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 text-[#d4af37]" />
            </div>
            <div>
              <div className="font-serif font-bold text-lg sm:text-xl tracking-tight text-[#1a1a1a] group-hover:text-[#800000] transition-colors flex items-center space-x-1.5">
                <span>BUGEMA ADVENTIST</span>
              </div>
              <p className="text-[10px] tracking-widest text-[#800000] uppercase font-bold">
                Secondary School • Est. 1948
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              
              if (item.mega) {
                return (
                  <div 
                    key={item.id}
                    className="relative py-2"
                    onMouseEnter={() => setActiveMegaTab(item.mega)}
                  >
                    <button
                      onClick={() => onNavigate(item.id)}
                      className={`px-3 py-2 rounded-full text-sm font-medium transition-colors flex items-center space-x-1 ${
                        isActive 
                          ? 'text-[#800000] font-bold bg-[#800000]/10' 
                          : 'text-[#262626] hover:text-[#800000] hover:bg-[#800000]/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                    </button>
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive 
                      ? 'text-[#800000] font-bold bg-[#800000]/10' 
                      : 'text-[#262626] hover:text-[#800000] hover:bg-[#800000]/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Apply Button */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={onOpenSearch}
              className="p-2.5 rounded-full bg-white border border-[#e5e5e0] text-[#525252] hover:text-[#800000] hover:border-[#800000]/30 transition-colors shadow-xs"
              title="Search school website"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('admissions')}
              className="relative group bg-[#800000] hover:bg-[#990000] text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-md transition-all flex items-center space-x-2 active:scale-95"
            >
              <GraduationCap className="w-4 h-4 text-[#d4af37]" />
              <span>Apply Now</span>
              <Sparkles className="w-3 h-3 text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-full bg-white border border-[#e5e5e0] text-[#525252]"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-2xl bg-white border border-[#e5e5e0] text-[#1a1a1a]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mega Menu Overlay */}
      <MegaMenu 
        activeTab={activeMegaTab} 
        onNavigate={onNavigate} 
        onClose={() => setActiveMegaTab(null)} 
      />

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[70px] bg-[#fdfcf8] border-b border-[#e5e5e0] shadow-xl p-6 z-50 animate-in fade-in slide-in-from-top-2">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-2xl text-base font-medium transition-colors ${
                  currentPage === item.id 
                    ? 'bg-[#800000] text-white font-bold' 
                    : 'text-[#1a1a1a] hover:bg-[#f9f9f5]'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4 border-t border-[#e5e5e0] flex flex-col space-y-3">
              <button
                onClick={() => {
                  onNavigate('admissions');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-[#800000] hover:bg-[#990000] text-white font-bold py-3 rounded-full text-sm transition-colors text-center flex items-center justify-center space-x-2"
              >
                <GraduationCap className="w-4 h-4 text-[#d4af37]" />
                <span>Apply Online for Admission</span>
              </button>

              <button
                onClick={() => {
                  onNavigate('admin');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-white hover:bg-[#f9f9f5] text-[#800000] font-bold py-2.5 rounded-full text-xs text-center border border-[#e5e5e0]"
              >
                Admin CMS Access
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
