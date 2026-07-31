import React from 'react';
import { Phone, Mail, Clock, Lock, Sparkles } from 'lucide-react';
import { SiteNotice } from '../../types';

interface TopHeaderProps {
  notice?: SiteNotice;
  onNavigate: (page: string) => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ notice, onNavigate }) => {
  return (
    <div className="bg-[#800000] text-white text-xs border-b border-[#990000] hidden md:block select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
        
        {/* Contact Quick Info */}
        <div className="flex items-center space-x-6">
          <a href="tel:+256392700100" className="flex items-center space-x-1.5 text-white/90 hover:text-[#d4af37] transition-colors">
            <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>+256 392 700 100</span>
          </a>
          <a href="mailto:info@bugema-adventist.ac.ug" className="flex items-center space-x-1.5 text-white/90 hover:text-[#d4af37] transition-colors">
            <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>info@bugema-adventist.ac.ug</span>
          </a>
          <div className="flex items-center space-x-1.5 text-white/80">
            <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Sabbath Worship: Sat 09:00 AM</span>
          </div>
        </div>

        {/* Announcement or Quick Action links */}
        <div className="flex items-center space-x-5">
          {notice && notice.active && (
            <button 
              onClick={() => onNavigate('admissions')}
              className="flex items-center space-x-2 bg-white/10 text-[#d4af37] px-2.5 py-0.5 rounded-full border border-white/20 hover:bg-white/20 transition-colors"
            >
              <Sparkles className="w-3 h-3 text-[#d4af37] animate-pulse" />
              <span className="truncate max-w-xs font-medium text-white">{notice.title}</span>
            </button>
          )}

          <div className="flex items-center space-x-3 text-white/90">
            <button 
              onClick={() => onNavigate('admissions')}
              className="hover:text-[#d4af37] transition-colors"
            >
              Fee Portal
            </button>
            <span className="text-white/30">|</span>
            <button 
              onClick={() => onNavigate('downloads')}
              className="hover:text-[#d4af37] transition-colors"
            >
              Download Center
            </button>
            <span className="text-white/30">|</span>
            <button 
              onClick={() => onNavigate('admin')}
              className="flex items-center space-x-1 text-[#d4af37] font-semibold hover:text-white transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Admin CMS</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
