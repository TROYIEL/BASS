import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, BookOpen, Shield, Award, Users, ArrowRight, Sparkles, 
  CheckCircle2, Calendar, FileText, ChevronRight, MapPin, Phone, Heart,
  Atom, Globe, Languages, Cpu
} from 'lucide-react';
import { getNews, getEvents, getGallery } from '../lib/cmsStore';
import { DEPARTMENTS } from '../data/initialData';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const news = getNews();
  const events = getEvents().filter(e => e.isUpcoming);
  const gallery = getGallery().slice(0, 4);

  const [activeSlide, setActiveSlide] = useState(0);

  const heroSlides = [
    {
      title: "Holistic Adventist Education for Tomorrow's Leaders",
      subtitle: "Nurturing the Head, Heart, and Hand since 1948 in Luweero, Uganda.",
      image: "/src/assets/images/school_campus_hero_1785330292872.jpg",
      badge: "SDA Secondary Boarding & Day School"
    },
    {
      title: "Excellence in Science, Robotics & National UNEB Examinations",
      subtitle: "Over 98.4% Division 1 & 2 pass rates in O-Level and A-Level examinations.",
      image: "/src/assets/images/school_science_lab_1785330304529.jpg",
      badge: "STEM & Innovation Center"
    },
    {
      title: "Spiritual Growth, Character & Vibrant Campus Life",
      subtitle: "Daily devotions, Sabbath chapel worship, pathfinders, brass band, and athletic tournaments.",
      image: "/src/assets/images/school_chapel_1785330330156.jpg",
      badge: "Spiritual & Character Building"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* ================= HERO BENTO GRID ROW ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Main Hero Card Tile (8 cols) */}
        <div className="lg:col-span-8 relative min-h-[460px] sm:min-h-[520px] rounded-3xl overflow-hidden shadow-sm border border-[#e5e5e0] bg-[#1a1a1a] text-white flex flex-col justify-end p-6 sm:p-10 group">
          
          {/* Slide Backgrounds */}
          {heroSlides.map((slide, index) => (
            <div
              key={slide.title}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === activeSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/60 to-transparent" />
            </div>
          ))}

          {/* Top Pill Tag */}
          <div className="absolute top-6 left-6 z-10 flex items-center space-x-2 bg-[#800000] text-white px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>{heroSlides[activeSlide].badge}</span>
          </div>

          {/* Content */}
          <div className="relative z-10 space-y-4 max-w-2xl pt-20">
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight tracking-tight">
              {heroSlides[activeSlide].title}
            </h1>
            <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed">
              {heroSlides[activeSlide].subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('admissions')}
                className="bg-[#800000] hover:bg-[#990000] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full shadow-md transition-all flex items-center space-x-2 active:scale-95"
              >
                <GraduationCap className="w-4 h-4 text-[#d4af37]" />
                <span>Apply Online for 2026</span>
                <ArrowRight className="w-4 h-4 text-[#d4af37]" />
              </button>

              <button
                onClick={() => onNavigate('about')}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs px-5 py-3.5 rounded-full backdrop-blur-md transition-colors"
              >
                Virtual Campus Tour
              </button>
            </div>
          </div>

          {/* Slide Dots */}
          <div className="absolute bottom-6 right-6 z-10 flex space-x-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                className={`h-2 rounded-full transition-all ${
                  i === activeSlide ? 'w-6 bg-[#d4af37]' : 'w-2 bg-white/40'
                }`}
              />
            ))}
          </div>

        </div>

        {/* Hero Side Bento Column (4 cols) */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-6">
          
          {/* Active Admission Intake Bento Card */}
          <div className="bg-[#800000] text-white p-6 rounded-3xl border border-[#990000] shadow-sm space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37] flex items-center space-x-1.5">
                  <Shield className="w-4 h-4" />
                  <span>Admissions Notice</span>
                </span>
                <span className="text-[10px] bg-white/10 text-white px-2.5 py-0.5 rounded-full font-bold">Intake Open</span>
              </div>

              <h3 className="text-lg font-serif font-bold text-white">S.1, S.2, S.3 & S.5 Intake 2026</h3>
              <p className="text-xs text-white/80 leading-relaxed">
                Applications open for boarding and day scholars. Submit documents online or calculate fees.
              </p>

              <ul className="space-y-1.5 text-xs text-white/90">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                  <span>PLE Aggregates 4 - 14 for S.1</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                  <span>Division 1 & 2 in UCE for A-Level</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onNavigate('admissions')}
              className="w-full bg-[#d4af37] hover:bg-[#c59b27] text-[#1a1a1a] font-bold text-xs py-3 rounded-full transition-colors flex items-center justify-center space-x-1.5"
            >
              <span>Calculate Fees & Apply</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Stat Gold Tile */}
          <div className="bg-[#d4af37] text-[#1a1a1a] p-6 rounded-3xl border border-[#c59b27] shadow-sm flex items-center justify-between">
            <div>
              <div className="text-3xl font-serif font-black text-[#800000]">98.4%</div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]/80">UNEB Division 1 & 2 Success</p>
            </div>
            <Award className="w-10 h-10 text-[#800000]" />
          </div>

        </div>

      </div>

      {/* ================= BENTO GRID: STATS BAR ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-3xl border border-[#e5e5e0] shadow-xs text-center space-y-1">
          <div className="text-3xl font-serif font-bold text-[#800000]">1,400+</div>
          <div className="text-xs text-[#525252] font-medium">Boarding & Day Scholars</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#e5e5e0] shadow-xs text-center space-y-1">
          <div className="text-3xl font-serif font-bold text-[#800000]">78 Years</div>
          <div className="text-xs text-[#525252] font-medium">Excellence in Service (1948 - 2026)</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#e5e5e0] shadow-xs text-center space-y-1">
          <div className="text-3xl font-serif font-bold text-[#800000]">60+</div>
          <div className="text-xs text-[#525252] font-medium">Qualified Teaching Faculty</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#e5e5e0] shadow-xs text-center space-y-1">
          <div className="text-3xl font-serif font-bold text-[#800000]">Top 10</div>
          <div className="text-xs text-[#525252] font-medium">Adventist Secondary School in East Africa</div>
        </div>

      </div>

      {/* ================= BENTO GRID: PRINCIPAL WELCOME & PILLARS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Principal Portrait Tile (5 cols) */}
        <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-[#e5e5e0] shadow-xs bg-white min-h-[420px] flex flex-col justify-end p-6 group">
          <img
            src="/src/assets/images/principal_portrait_1785330316468.jpg"
            alt="Principal Pastor David Sekitoleko"
            className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#800000] via-[#800000]/40 to-transparent" />
          <div className="relative z-10 text-white space-y-1">
            <span className="text-[10px] bg-[#d4af37] text-[#1a1a1a] px-2.5 py-0.5 rounded-full font-extrabold uppercase tracking-widest">School Head</span>
            <h3 className="font-serif font-bold text-xl text-white">Pastor David Sekitoleko</h3>
            <p className="text-xs text-white/90 font-medium">Principal & Head of School</p>
          </div>
        </div>

        {/* Welcome Message Card (7 cols) */}
        <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-[#e5e5e0] shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#800000]">Welcome to Bugema SS</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1a1a1a] leading-tight">
              Empowering Students Through Christian Faith, Science & Moral Character
            </h2>
            <p className="text-sm text-[#525252] leading-relaxed font-normal">
              On behalf of the Board of Governors, faculty, and student body, I welcome you to Bugema Adventist Secondary School. Founded in 1948 by the Seventh-day Adventist Church, our school has consistently provided an environment where spiritual values harmoniously blend with rigorous academic inquiry.
            </p>
            <p className="text-sm text-[#525252] leading-relaxed font-normal">
              We believe that true education means more than the pursuit of certain courses of study; it means the harmonious development of the physical, mental, and spiritual powers.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('about')}
              className="bg-[#800000] hover:bg-[#990000] text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors flex items-center space-x-2"
            >
              <span>Read Full Message & History</span>
              <ArrowRight className="w-4 h-4 text-[#d4af37]" />
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="bg-[#f9f9f5] hover:bg-[#e5e5e0] text-[#1a1a1a] text-xs font-bold px-5 py-3 rounded-full border border-[#e5e5e0] transition-colors"
            >
              Book a School Visit
            </button>
          </div>
        </div>

      </div>

      {/* ================= BENTO GRID: FOUR PILLARS ================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif font-bold text-[#1a1a1a]">Four Pillars of Bugema SS</h2>
          <span className="text-xs text-[#800000] font-bold uppercase tracking-wider">Holistic Education</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-white p-6 rounded-3xl border border-[#e5e5e0] shadow-xs space-y-3 hover:border-[#800000]/40 transition-colors group">
            <div className="w-10 h-10 rounded-2xl bg-[#800000]/10 flex items-center justify-center text-[#800000] group-hover:scale-110 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#1a1a1a]">Academic Rigor</h3>
            <p className="text-xs text-[#666666] leading-relaxed">
              Comprehensive UNEB O-Level and A-Level curricula in Sciences, Mathematics, and Humanities.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#e5e5e0] shadow-xs space-y-3 hover:border-[#800000]/40 transition-colors group">
            <div className="w-10 h-10 rounded-2xl bg-[#800000]/10 flex items-center justify-center text-[#800000] group-hover:scale-110 transition-transform">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#1a1a1a]">Christian Faith</h3>
            <p className="text-xs text-[#666666] leading-relaxed">
              Daily prayer, Bible study, Pathfinder youth leadership, and Sabbath chapel fellowship.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#e5e5e0] shadow-xs space-y-3 hover:border-[#800000]/40 transition-colors group">
            <div className="w-10 h-10 rounded-2xl bg-[#800000]/10 flex items-center justify-center text-[#800000] group-hover:scale-110 transition-transform">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#1a1a1a]">STEM & Innovation</h3>
            <p className="text-xs text-[#666666] leading-relaxed">
              Hands-on robotics lab, computer programming, 3D printing, and agricultural science.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#e5e5e0] shadow-xs space-y-3 hover:border-[#800000]/40 transition-colors group">
            <div className="w-10 h-10 rounded-2xl bg-[#800000]/10 flex items-center justify-center text-[#800000] group-hover:scale-110 transition-transform">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#1a1a1a]">Boarding Care</h3>
            <p className="text-xs text-[#666666] leading-relaxed">
              Secure hostels, 24/7 campus medical clinic, balanced vegetarian meals, and sports facilities.
            </p>
          </div>

        </div>
      </div>

      {/* ================= BENTO GRID: ACADEMIC DEPARTMENTS ================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif font-bold text-[#1a1a1a]">Academic Departments</h2>
          <button
            onClick={() => onNavigate('academics')}
            className="text-xs text-[#800000] font-bold hover:underline flex items-center space-x-1"
          >
            <span>View All Subjects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEPARTMENTS.slice(0, 3).map((dept) => (
            <div
              key={dept.id}
              className="bg-white p-6 rounded-3xl border border-[#e5e5e0] shadow-xs hover:border-[#800000]/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="p-2.5 rounded-2xl bg-[#800000]/10 text-[#800000]">
                    <Atom className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] bg-[#f9f9f5] text-[#525252] border border-[#e5e5e0] px-3 py-1 rounded-full font-medium">Head: {dept.headOfDept}</span>
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1a1a1a]">{dept.name}</h3>
                <p className="text-xs text-[#666666] line-clamp-2 leading-relaxed">{dept.description}</p>
              </div>

              <div className="pt-3 border-t border-[#e5e5e0] space-y-2">
                <div className="text-[10px] uppercase font-bold text-[#800000] tracking-wider">Subjects:</div>
                <div className="flex flex-wrap gap-1.5">
                  {dept.subjects.map((sub) => (
                    <span key={sub} className="text-[10px] bg-[#f9f9f5] text-[#262626] border border-[#e5e5e0] px-2.5 py-0.5 rounded-full font-medium">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= BENTO GRID: NEWS & EVENTS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* News Tile (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif font-bold text-[#1a1a1a] flex items-center space-x-2">
              <FileText className="w-5 h-5 text-[#800000]" />
              <span>Campus News</span>
            </h2>
            <button onClick={() => onNavigate('news')} className="text-xs text-[#800000] font-bold hover:underline">
              Read All News
            </button>
          </div>

          <div className="space-y-4">
            {news.slice(0, 2).map((item) => (
              <div
                key={item.id}
                onClick={() => onNavigate('news')}
                className="bg-white border border-[#e5e5e0] rounded-3xl overflow-hidden hover:border-[#800000]/40 transition-all cursor-pointer grid grid-cols-1 sm:grid-cols-12 group shadow-xs"
              >
                <div className="sm:col-span-5 relative h-48 sm:h-auto overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="sm:col-span-7 p-5 space-y-2 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-2 text-[10px] text-[#800000] font-bold uppercase tracking-wider">
                      <span>{item.category}</span>
                      <span>•</span>
                      <span>{item.date}</span>
                    </div>
                    <h3 className="font-serif font-bold text-base text-[#1a1a1a] group-hover:text-[#800000] transition-colors line-clamp-2 mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#666666] line-clamp-2 mt-1 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                  <div className="text-[11px] text-[#800000] font-bold flex items-center space-x-1 pt-1">
                    <span>Read Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Events Tile (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif font-bold text-[#1a1a1a] flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-[#800000]" />
              <span>Upcoming Events</span>
            </h2>
            <button onClick={() => onNavigate('news')} className="text-xs text-[#800000] font-bold hover:underline">
              Full Calendar
            </button>
          </div>

          <div className="space-y-3">
            {events.map((evt) => (
              <div
                key={evt.id}
                className="bg-white border border-[#e5e5e0] p-4 rounded-3xl space-y-2 hover:border-[#800000]/40 transition-all shadow-xs"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-[#800000] text-white px-3 py-1.5 rounded-2xl text-center min-w-[50px]">
                      <span className="block text-[10px] font-bold uppercase text-[#d4af37]">
                        {new Date(evt.date).toLocaleString('default', { month: 'short' })}
                      </span>
                      <span className="block text-base font-black">
                        {new Date(evt.date).getDate()}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1a1a1a]">{evt.title}</h4>
                      <p className="text-[11px] text-[#666666]">{evt.time} • {evt.location}</p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[#525252] line-clamp-2">{evt.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ================= BENTO GRID: BANNER CTA ================= */}
      <div className="bg-[#800000] text-white rounded-3xl p-8 sm:p-12 border border-[#990000] shadow-md flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl text-center md:text-left">
          <span className="px-3 py-1 rounded-full bg-white/10 text-[#d4af37] font-bold text-xs uppercase tracking-wider">
            Ready to Join Bugema SS?
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black tracking-tight leading-tight">
            Begin Your Journey of Educational & Spiritual Growth
          </h2>
          <p className="text-sm text-white/90 leading-relaxed font-normal">
            Submit your online application for S.1 to S.6 entry or download our complete prospectus and fee structure today.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
          <button
            onClick={() => onNavigate('admissions')}
            className="bg-[#d4af37] hover:bg-[#c59b27] text-[#1a1a1a] font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-all text-center shadow-sm"
          >
            Apply Online Now
          </button>
          <button
            onClick={() => onNavigate('downloads')}
            className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-all text-center border border-white/20"
          >
            Download Fee Structure
          </button>
        </div>
      </div>

    </div>
  );
};
