import React from 'react';
import { History, Target, Shield, Heart, Award, BookOpen, Users, MapPin, Phone, Mail } from 'lucide-react';
import { getStaff } from '../lib/cmsStore';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const staff = getStaff();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner Tile */}
      <section className="bg-[#800000] text-white rounded-3xl p-8 sm:p-12 border border-[#990000] shadow-sm text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">Founded 1948 • Luweero, Uganda</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">About Bugema Adventist SS</h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
            A rich heritage of academic leadership, holistic Adventist Christian education, and character transformation for over seven decades.
          </p>
        </div>
      </section>

      {/* Vision, Mission & Core Values Bento Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white border border-[#e5e5e0] p-8 rounded-3xl space-y-4 hover:border-[#800000]/40 transition-all shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-[#800000]/10 flex items-center justify-center text-[#800000]">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-xl text-[#1a1a1a]">Our Vision</h3>
          <p className="text-xs text-[#525252] leading-relaxed">
            To be a premier Christian secondary institution in East Africa recognized for spiritual devotion, academic leadership, scientific innovation, and selfless community service.
          </p>
        </div>

        <div className="bg-white border border-[#e5e5e0] p-8 rounded-3xl space-y-4 hover:border-[#800000]/40 transition-all shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-[#800000]/10 flex items-center justify-center text-[#800000]">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-xl text-[#1a1a1a]">Our Mission</h3>
          <p className="text-xs text-[#525252] leading-relaxed">
            To provide quality holistic Christian education that develops the mental, physical, social, and spiritual capacities of every student, preparing them for joyful service in this world and higher service in the world to come.
          </p>
        </div>

        <div className="bg-white border border-[#e5e5e0] p-8 rounded-3xl space-y-4 hover:border-[#800000]/40 transition-all shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-[#800000]/10 flex items-center justify-center text-[#800000]">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-xl text-[#1a1a1a]">Our Motto & Values</h3>
          <div className="space-y-2 text-xs text-[#525252]">
            <p className="font-bold text-[#800000]">"To Excel in Service"</p>
            <ul className="space-y-1 list-disc list-inside text-[#666666]">
              <li>Faith & Reverence to God</li>
              <li>Academic Integrity & Honesty</li>
              <li>Respect & Kindness</li>
              <li>Punctuality & Discipline</li>
            </ul>
          </div>
        </div>

      </section>

      {/* History & Heritage Section */}
      <section className="bg-white border border-[#e5e5e0] rounded-3xl p-8 sm:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#800000]">Our Heritage Timeline</span>
            <h2 className="text-3xl font-serif font-bold text-[#1a1a1a]">Over 78 Years of Educational Legacy</h2>
          </div>

          <p className="text-xs sm:text-sm text-[#525252] leading-relaxed font-normal">
            Bugema Adventist Secondary School was established in 1948 by early Seventh-day Adventist missionaries as a training institute and secondary academy. Located on Bugema Hill in Luweero District, Uganda, the institution grew rapidly into one of the country's most respected educational centers.
          </p>

          <p className="text-xs sm:text-sm text-[#525252] leading-relaxed font-normal">
            Over decades, Bugema SS has produced thousands of distinguished medical doctors, engineers, theologians, public servants, entrepreneurs, and educators serving across Uganda and internationally.
          </p>

          <div className="grid grid-cols-2 gap-4 text-xs pt-2">
            <div className="p-4 rounded-2xl bg-[#f9f9f5] border border-[#e5e5e0]">
              <span className="block text-[#800000] font-bold text-lg">1948</span>
              <span className="text-[#525252]">School Founded</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#f9f9f5] border border-[#e5e5e0]">
              <span className="block text-[#800000] font-bold text-lg">U0053</span>
              <span className="text-[#525252]">UNEB Center Code</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-3xl overflow-hidden border border-[#e5e5e0] shadow-xs">
            <img
              src="/src/assets/images/school_campus_hero_1785330292872.jpg"
              alt="Bugema SS Historic Campus"
              className="w-full h-[380px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

      </section>

      {/* Leadership & Faculty */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#800000]">School Governance</span>
          <h2 className="text-3xl font-serif font-bold text-[#1a1a1a]">Our Leadership & Administration</h2>
          <p className="text-xs text-[#666666]">Dedicated administrators committed to academic excellence and spiritual leadership.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {staff.map((person) => (
            <div
              key={person.id}
              className="bg-white border border-[#e5e5e0] rounded-3xl overflow-hidden p-5 space-y-4 hover:border-[#800000]/40 transition-all shadow-xs group"
            >
              <div className="h-48 rounded-2xl overflow-hidden relative bg-[#f9f9f5]">
                <img
                  src={person.imageUrl}
                  alt={person.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif font-bold text-base text-[#1a1a1a] group-hover:text-[#800000] transition-colors">
                  {person.name}
                </h3>
                <p className="text-xs font-bold text-[#800000]">{person.role}</p>
                <p className="text-[11px] text-[#666666] line-clamp-3 leading-relaxed">{person.bio}</p>
                <div className="pt-2 text-[10px] text-[#888888] border-t border-[#e5e5e0] truncate">
                  {person.qualification}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
