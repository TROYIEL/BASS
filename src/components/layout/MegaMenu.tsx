import React from 'react';
import { BookOpen, GraduationCap, ShieldCheck, Heart, Award, FileText, Calendar, Building2, Music, Dumbbell } from 'lucide-react';

interface MegaMenuProps {
  activeTab: 'academics' | 'admissions' | 'student-life' | 'about' | null;
  onNavigate: (page: string) => void;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ activeTab, onNavigate, onClose }) => {
  if (!activeTab) return null;

  const handleLinkClick = (page: string) => {
    onNavigate(page);
    onClose();
  };

  return (
    <div 
      className="absolute top-full left-0 w-full bg-[#fdfcf8] border-b border-[#e5e5e0] text-[#1a1a1a] shadow-xl py-8 px-6 lg:px-12 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
      onMouseLeave={onClose}
    >
      <div className="max-w-7xl mx-auto">
        {activeTab === 'academics' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#800000] font-bold text-xs tracking-wider uppercase">
                <BookOpen className="w-4 h-4 text-[#800000]" />
                <span>Curriculum & Levels</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#262626]">
                <li>
                  <button onClick={() => handleLinkClick('academics')} className="hover:text-[#800000] transition-colors text-left font-semibold block">
                    O-Level Curriculum (S.1 - S.4)
                  </button>
                  <p className="text-xs text-[#666666] mt-0.5">Lower secondary national competence curriculum & UNEB prep.</p>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('academics')} className="hover:text-[#800000] transition-colors text-left font-semibold block">
                    A-Level Combinations (S.5 - S.6)
                  </button>
                  <p className="text-xs text-[#666666] mt-0.5">PCM, BCM, PEM, HEG, MEG, DEG & Arts pathways.</p>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#800000] font-bold text-xs tracking-wider uppercase">
                <Building2 className="w-4 h-4 text-[#800000]" />
                <span>Academic Departments</span>
              </div>
              <ul className="space-y-2 text-sm text-[#262626]">
                <li><button onClick={() => handleLinkClick('academics')} className="hover:text-[#800000] text-left block">Sciences & Mathematics</button></li>
                <li><button onClick={() => handleLinkClick('academics')} className="hover:text-[#800000] text-left block">Humanities & Social Sciences</button></li>
                <li><button onClick={() => handleLinkClick('academics')} className="hover:text-[#800000] text-left block">Languages & Literature</button></li>
                <li><button onClick={() => handleLinkClick('academics')} className="hover:text-[#800000] text-left block">Theology & Religious Education</button></li>
                <li><button onClick={() => handleLinkClick('academics')} className="hover:text-[#800000] text-left block">ICT & Robotics Innovation Hub</button></li>
              </ul>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-[#e5e5e0] space-y-3 shadow-xs">
              <div className="flex items-center space-x-2 text-[#800000] font-bold text-sm">
                <Award className="w-4 h-4 text-[#d4af37]" />
                <span>Academic Standards</span>
              </div>
              <p className="text-xs text-[#525252] leading-relaxed">
                Bugema SS consistently ranks among Uganda's top Adventist secondary institutions with over 98.4% Division 1 & 2 national exam success.
              </p>
              <button 
                onClick={() => handleLinkClick('downloads')} 
                className="inline-flex items-center space-x-2 text-xs text-[#800000] font-bold hover:underline pt-1"
              >
                <span>View UNEB Performance Reports</span>
                <span>→</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'admissions' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#800000] font-bold text-xs tracking-wider uppercase">
                <GraduationCap className="w-4 h-4 text-[#800000]" />
                <span>Enrollment Process</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#262626]">
                <li>
                  <button onClick={() => handleLinkClick('admissions')} className="hover:text-[#800000] transition-colors text-left font-semibold block">
                    How to Apply Online
                  </button>
                  <p className="text-xs text-[#666666] mt-0.5">Simple 3-step admission application & document upload.</p>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('admissions')} className="hover:text-[#800000] transition-colors text-left font-semibold block">
                    Admission Requirements & Cut-offs
                  </button>
                  <p className="text-xs text-[#666666] mt-0.5">PLE and UCE aggregates required for S.1 and S.5 entry.</p>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#800000] font-bold text-xs tracking-wider uppercase">
                <FileText className="w-4 h-4 text-[#800000]" />
                <span>Fees & Forms</span>
              </div>
              <ul className="space-y-2 text-sm text-[#262626]">
                <li><button onClick={() => handleLinkClick('admissions')} className="hover:text-[#800000] text-left block">Interactive Fee Estimator</button></li>
                <li><button onClick={() => handleLinkClick('downloads')} className="hover:text-[#800000] text-left block">Download Joining Instructions PDF</button></li>
                <li><button onClick={() => handleLinkClick('downloads')} className="hover:text-[#800000] text-left block">Medical & Health Declaration Form</button></li>
                <li><button onClick={() => handleLinkClick('admissions')} className="hover:text-[#800000] text-left block">Bank Account Payment Channels</button></li>
              </ul>
            </div>

            <div className="bg-[#800000] text-white p-5 rounded-3xl space-y-3 shadow-md">
              <div className="flex items-center space-x-2 text-[#d4af37] font-bold text-sm">
                <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
                <span>Apply for 2026/2027</span>
              </div>
              <p className="text-xs text-white/90">
                Applications for S.1, S.2, S.3, and S.5 intake are currently open. Secure your student's place today.
              </p>
              <button 
                onClick={() => handleLinkClick('admissions')}
                className="w-full bg-[#d4af37] hover:bg-[#c59b27] text-[#1a1a1a] font-bold py-2 rounded-full text-xs transition-colors"
              >
                Start Admission Application
              </button>
            </div>
          </div>
        )}

        {activeTab === 'student-life' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#800000] font-bold text-xs tracking-wider uppercase">
                <Building2 className="w-4 h-4 text-[#800000]" />
                <span>Boarding & Facilities</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#262626]">
                <li><button onClick={() => handleLinkClick('student-life')} className="hover:text-[#800000] text-left block font-medium">Ellen G. White Girls Hostel & Daniel Boys Hostel</button></li>
                <li><button onClick={() => handleLinkClick('student-life')} className="hover:text-[#800000] text-left block font-medium">Campus Dining & Nutritious Vegetarian Meals</button></li>
                <li><button onClick={() => handleLinkClick('student-life')} className="hover:text-[#800000] text-left block font-medium">24/7 Campus Health Center & Security</button></li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#800000] font-bold text-xs tracking-wider uppercase">
                <Music className="w-4 h-4 text-[#800000]" />
                <span>Clubs & Ministry</span>
              </div>
              <ul className="space-y-2 text-sm text-[#262626]">
                <li><button onClick={() => handleLinkClick('student-life')} className="hover:text-[#800000] text-left block">Pathfinder Club & Scouting</button></li>
                <li><button onClick={() => handleLinkClick('student-life')} className="hover:text-[#800000] text-left block">Bugema School Choir & Brass Band</button></li>
                <li><button onClick={() => handleLinkClick('student-life')} className="hover:text-[#800000] text-left block">Science, Robotics & ICT Innovators</button></li>
                <li><button onClick={() => handleLinkClick('student-life')} className="hover:text-[#800000] text-left block">Debating & Writers Society</button></li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#800000] font-bold text-xs tracking-wider uppercase">
                <Dumbbell className="w-4 h-4 text-[#800000]" />
                <span>Sports & Athletics</span>
              </div>
              <ul className="space-y-2 text-sm text-[#262626]">
                <li><button onClick={() => handleLinkClick('student-life')} className="hover:text-[#800000] text-left block">Volleyball & Basketball Courts</button></li>
                <li><button onClick={() => handleLinkClick('student-life')} className="hover:text-[#800000] text-left block">Track & Field Athletics Oval</button></li>
                <li><button onClick={() => handleLinkClick('student-life')} className="hover:text-[#800000] text-left block">Inter-House Tournaments</button></li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#800000] font-bold text-xs tracking-wider uppercase">
                <Heart className="w-4 h-4 text-[#800000]" />
                <span>Heritage & Values</span>
              </div>
              <ul className="space-y-2 text-sm text-[#262626]">
                <li><button onClick={() => handleLinkClick('about')} className="hover:text-[#800000] text-left block font-medium">History (Founded 1948)</button></li>
                <li><button onClick={() => handleLinkClick('about')} className="hover:text-[#800000] text-left block font-medium">Vision, Mission & Core Values</button></li>
                <li><button onClick={() => handleLinkClick('about')} className="hover:text-[#800000] text-left block font-medium">Principal's Welcome Address</button></li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#800000] font-bold text-xs tracking-wider uppercase">
                <Building2 className="w-4 h-4 text-[#800000]" />
                <span>Leadership & Governance</span>
              </div>
              <ul className="space-y-2 text-sm text-[#262626]">
                <li><button onClick={() => handleLinkClick('about')} className="hover:text-[#800000] text-left block">Board of Governors</button></li>
                <li><button onClick={() => handleLinkClick('about')} className="hover:text-[#800000] text-left block">School Administration Team</button></li>
                <li><button onClick={() => handleLinkClick('about')} className="hover:text-[#800000] text-left block">Head Teachers & Department Heads</button></li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#800000] font-bold text-xs tracking-wider uppercase">
                <Calendar className="w-4 h-4 text-[#800000]" />
                <span>Media & Downloads</span>
              </div>
              <ul className="space-y-2 text-sm text-[#262626]">
                <li><button onClick={() => handleLinkClick('gallery')} className="hover:text-[#800000] text-left block">Campus Photo Gallery</button></li>
                <li><button onClick={() => handleLinkClick('news')} className="hover:text-[#800000] text-left block">Latest News & Press Releases</button></li>
                <li><button onClick={() => handleLinkClick('contact')} className="hover:text-[#800000] text-left block">Campus Map & Contact Us</button></li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
