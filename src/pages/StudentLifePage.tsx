import React, { useState } from 'react';
import { Home, Music, Dumbbell, Heart, Shield, Users, Sparkles, CheckCircle2 } from 'lucide-react';

interface StudentLifePageProps {
  onNavigate: (page: string) => void;
}

export const StudentLifePage: React.FC<StudentLifePageProps> = ({ onNavigate }) => {
  const [activeModalClub, setActiveModalClub] = useState<string | null>(null);

  const clubs = [
    {
      name: 'Pathfinder Club & Youth Leadership',
      category: 'Spiritual & Camping',
      desc: 'Outdoor survival skills, marching drills, community service, nature honors, and East African Pathfinder Camporees.',
      schedule: 'Wednesdays & Sabbath Afternoons'
    },
    {
      name: 'Bugema School Choir & Brass Band',
      category: 'Music & Performing Arts',
      desc: 'Four-part vocal harmony, trumpet & brass instruments, sacred concerts, and national parade performances.',
      schedule: 'Daily Rehearsals 5:00 PM'
    },
    {
      name: 'Robotics & ICT Innovators',
      category: 'STEM & Technology',
      desc: 'Coding in Python, micro-controller circuits, 3D printing, and building automated agricultural sensors.',
      schedule: 'Tuesdays & Thursdays'
    },
    {
      name: 'Debate & Public Speaking Society',
      category: 'Academic & Civic',
      desc: 'National inter-school debates, Model United Nations, essay writing competitions, and parliamentary procedures.',
      schedule: 'Mondays 4:30 PM'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner Tile */}
      <section className="bg-[#800000] text-white rounded-3xl p-8 sm:p-12 border border-[#990000] shadow-sm text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">Holistic Campus Environment</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">Student Life & Boarding</h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
            A vibrant, caring campus community where lifelong friendships, spiritual devotion, and talent development flourish.
          </p>
        </div>
      </section>

      {/* 1. BOARDING & HOSTEL LIFE */}
      <section className="bg-white border border-[#e5e5e0] rounded-3xl p-8 sm:p-12 space-y-8 shadow-xs">
        
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#800000] flex items-center space-x-2">
            <Home className="w-4 h-4" />
            <span>Residential Quarters</span>
          </span>
          <h2 className="text-3xl font-serif font-bold text-[#1a1a1a]">Boarding Facilities & Hostels</h2>
          <p className="text-xs text-[#525252] font-normal">
            We operate separate, highly secure hostels for female scholars (Ellen G. White Hostel) and male scholars (Daniel Hostel), supervised by experienced resident matrons and patrons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#f9f9f5] border border-[#e5e5e0] p-6 rounded-3xl space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#800000]/10 text-[#800000] flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#1a1a1a]">24/7 Security & Care</h3>
            <p className="text-xs text-[#525252] leading-relaxed">Gated campus access, CCTV monitoring, and dedicated resident matrons providing parental oversight.</p>
          </div>

          <div className="bg-[#f9f9f5] border border-[#e5e5e0] p-6 rounded-3xl space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#800000]/10 text-[#800000] flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#1a1a1a]">Nutritious Dining</h3>
            <p className="text-xs text-[#525252] leading-relaxed">Balanced, wholesome vegetarian meals prepared under strict hygiene standards in our central dining hall.</p>
          </div>

          <div className="bg-[#f9f9f5] border border-[#e5e5e0] p-6 rounded-3xl space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#800000]/10 text-[#800000] flex items-center justify-center">
              <Home className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#1a1a1a]">Campus Health Infirmary</h3>
            <p className="text-xs text-[#525252] leading-relaxed">On-site medical clinic staffed by certified nurses with quick ambulance connection to main hospitals.</p>
          </div>
        </div>

      </section>

      {/* 2. CLUBS & SOCIETIES */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-[#800000]">Co-Curricular Activities</span>
          <h2 className="text-3xl font-serif font-bold text-[#1a1a1a]">Clubs & Societies</h2>
          <p className="text-xs text-[#666666]">Developing leadership, creative expression, and teamwork beyond the classroom.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {clubs.map((club) => (
            <div
              key={club.name}
              className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-4 hover:border-[#800000]/40 transition-all flex flex-col justify-between shadow-xs"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-[#800000] bg-[#800000]/10 px-3 py-1 rounded-full uppercase">
                  {club.category}
                </span>
                <h3 className="font-serif font-bold text-lg text-[#1a1a1a]">{club.name}</h3>
                <p className="text-xs text-[#525252] leading-relaxed">{club.desc}</p>
              </div>

              <div className="pt-3 border-t border-[#e5e5e0] flex items-center justify-between text-xs">
                <span className="text-[#666666]">Meets: {club.schedule}</span>
                <button
                  onClick={() => setActiveModalClub(club.name)}
                  className="text-[#800000] font-bold hover:underline"
                >
                  Join Club
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SPORTS & ATHLETICS */}
      <section className="bg-white border border-[#e5e5e0] rounded-3xl p-8 sm:p-12 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#800000] flex items-center space-x-2">
              <Dumbbell className="w-4 h-4" />
              <span>Physical Fitness</span>
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#1a1a1a]">Sports & Athletics Facilities</h2>
            <p className="text-xs text-[#525252] leading-relaxed font-normal">
              Bugema SS features an athletics track, regulation volleyball courts, basketball courts, and football grounds. Annual inter-house competitions build camaraderie, stamina, and discipline across all student year groups.
            </p>

            <ul className="space-y-2 text-xs text-[#525252]">
              <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>District Champions in Senior Boys Volleyball</span></li>
              <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Annual Inter-House Sports Gala</span></li>
              <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Track & Field Athletics Training</span></li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-[#e5e5e0] shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=1200&q=80"
                alt="Bugema SS Sports"
                className="w-full h-72 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>
      </section>

      {/* JOIN CLUB MODAL */}
      {activeModalClub && (
        <div className="fixed inset-0 z-50 bg-[#1a1a1a]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#e5e5e0] rounded-3xl p-6 max-w-md w-full space-y-4 shadow-xl">
            <h3 className="font-serif font-bold text-lg text-[#1a1a1a]">Join {activeModalClub}</h3>
            <p className="text-xs text-[#525252]">
              All registered scholars can join co-curricular clubs during orientation week at the beginning of each term. Please inform your class teacher or hostel patron.
            </p>
            <button
              onClick={() => setActiveModalClub(null)}
              className="w-full bg-[#800000] hover:bg-[#990000] text-white font-bold text-xs py-3 rounded-full"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
