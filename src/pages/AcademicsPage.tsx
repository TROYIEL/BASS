import React, { useState } from 'react';
import { BookOpen, GraduationCap, Award, Atom, Globe, Languages, Cpu, CheckCircle2, FileText, Download } from 'lucide-react';
import { DEPARTMENTS } from '../data/initialData';

interface AcademicsPageProps {
  onNavigate: (page: string) => void;
}

export const AcademicsPage: React.FC<AcademicsPageProps> = ({ onNavigate }) => {
  const [selectedTab, setSelectedTab] = useState<'olevel' | 'alevel' | 'departments'>('olevel');

  const aLevelCombinations = [
    { title: 'PCM/M', desc: 'Physics, Chemistry, Mathematics & Subsidiary Math', category: 'Science' },
    { title: 'BCM/SubMath', desc: 'Biology, Chemistry, Mathematics & ICT', category: 'Science' },
    { title: 'PEM/ICT', desc: 'Physics, Economics, Mathematics & ICT', category: 'Science/Economics' },
    { title: 'MEG/SubMath', desc: 'Mathematics, Economics, Geography & Sub Math', category: 'Economics' },
    { title: 'HEG/SubICT', desc: 'History, Economics, Geography & Sub ICT', category: 'Arts & Humanities' },
    { title: 'DEG/SubICT', desc: 'Divinity (CRE), Economics, Geography & Sub ICT', category: 'Arts & Theology' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner Tile */}
      <section className="bg-[#800000] text-white rounded-3xl p-8 sm:p-12 border border-[#990000] shadow-sm text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">UNEB Center U0053</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">Academic Curriculum & Departments</h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
             Rigorous national UNEB secondary education structured around critical thinking, practical laboratory work, and Christian moral principles.
          </p>
        </div>
      </section>

      {/* Tabs Bar */}
      <section className="flex justify-center">
        <div className="inline-flex space-x-2 bg-white p-1.5 rounded-full border border-[#e5e5e0] shadow-xs">
          <button
            onClick={() => setSelectedTab('olevel')}
            className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all ${
              selectedTab === 'olevel' ? 'bg-[#800000] text-white shadow-xs' : 'text-[#525252] hover:text-[#1a1a1a]'
            }`}
          >
            O-Level (S.1 - S.4)
          </button>

          <button
            onClick={() => setSelectedTab('alevel')}
            className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all ${
              selectedTab === 'alevel' ? 'bg-[#800000] text-white shadow-xs' : 'text-[#525252] hover:text-[#1a1a1a]'
            }`}
          >
            A-Level Combinations (S.5 - S.6)
          </button>

          <button
            onClick={() => setSelectedTab('departments')}
            className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all ${
              selectedTab === 'departments' ? 'bg-[#800000] text-white shadow-xs' : 'text-[#525252] hover:text-[#1a1a1a]'
            }`}
          >
            Academic Departments
          </button>
        </div>
      </section>

      {/* TAB 1: O-LEVEL */}
      {selectedTab === 'olevel' && (
        <section className="space-y-6">
          <div className="bg-white border border-[#e5e5e0] p-8 sm:p-12 rounded-3xl space-y-6 shadow-xs">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#800000]">Lower Secondary Curriculum</span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1a1a1a]">Uganda Certificate of Education (UCE)</h2>
            </div>

            <p className="text-xs sm:text-sm text-[#525252] leading-relaxed font-normal max-w-3xl">
              Our O-Level program aligns with the Ministry of Education & Sports revised competency-based curriculum. Students complete core compulsory subjects alongside electives in vocational skills, fine art, and foreign languages.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="p-6 rounded-3xl bg-[#f9f9f5] border border-[#e5e5e0] space-y-3">
                <h3 className="text-sm font-bold text-[#800000]">Compulsory Core Subjects</h3>
                <ul className="space-y-2 text-xs text-[#525252]">
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Mathematics</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>English Language & Literature</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Physics & Chemistry</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Biology & Geography</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>History & Political Education</span></li>
                </ul>
              </div>

              <div className="p-6 rounded-3xl bg-[#f9f9f5] border border-[#e5e5e0] space-y-3">
                <h3 className="text-sm font-bold text-[#800000]">Electives & Practical Vocational</h3>
                <ul className="space-y-2 text-xs text-[#525252]">
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Agriculture & Poultry Science</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Computer Studies / ICT</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Entrepreneurship Education</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Fine Art & Technical Drawing</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Kiswahili & French</span></li>
                </ul>
              </div>

              <div className="p-6 rounded-3xl bg-[#f9f9f5] border border-[#e5e5e0] space-y-3">
                <h3 className="text-sm font-bold text-[#800000]">Spiritual & Moral Foundation</h3>
                <ul className="space-y-2 text-xs text-[#525252]">
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Christian Religious Education (CRE)</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Bible Doctrine Studies</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#800000]" /><span>Pathfinder Youth Honors</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: A-LEVEL */}
      {selectedTab === 'alevel' && (
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#800000]">Upper Secondary</span>
            <h2 className="text-3xl font-serif font-bold text-[#1a1a1a]">UACE A-Level Subject Combinations</h2>
            <p className="text-xs text-[#666666]">All combinations include General Paper (GP) and Subsidiary ICT/Maths.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {aLevelCombinations.map((combo) => (
              <div
                key={combo.title}
                className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-3 hover:border-[#800000]/40 transition-all shadow-xs"
              >
                <span className="text-[10px] font-bold text-[#800000] bg-[#800000]/10 px-3 py-1 rounded-full uppercase">
                  {combo.category}
                </span>
                <h3 className="font-serif font-bold text-xl text-[#1a1a1a]">{combo.title}</h3>
                <p className="text-xs text-[#525252] leading-relaxed">{combo.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-3xl bg-[#f9f9f5] border border-[#e5e5e0] text-center space-y-3">
            <p className="text-xs text-[#525252]">
              Need advice selecting the right subject combination for university medical, engineering, or law entry?
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-[#800000] hover:bg-[#990000] text-white font-bold text-xs px-6 py-3 rounded-full transition-colors shadow-xs"
            >
              Consult Academic Counselor
            </button>
          </div>
        </section>
      )}

      {/* TAB 3: DEPARTMENTS */}
      {selectedTab === 'departments' && (
        <section className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DEPARTMENTS.map((dept) => (
              <div
                key={dept.id}
                className="bg-white border border-[#e5e5e0] p-8 rounded-3xl space-y-5 hover:border-[#800000]/40 transition-all shadow-xs"
              >
                <div className="flex items-center justify-between border-b border-[#e5e5e0] pb-4">
                  <h3 className="font-serif font-bold text-xl text-[#1a1a1a]">{dept.name}</h3>
                  <span className="text-xs font-bold text-[#800000] bg-[#800000]/10 px-3 py-1 rounded-full">
                    Head: {dept.headOfDept}
                  </span>
                </div>

                <p className="text-xs text-[#525252] leading-relaxed">{dept.description}</p>

                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#800000]">Subjects Included:</span>
                  <div className="flex flex-wrap gap-2">
                    {dept.subjects.map((s) => (
                      <span key={s} className="text-xs bg-[#f9f9f5] text-[#262626] px-3 py-1 rounded-full border border-[#e5e5e0]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-[#e5e5e0]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#800000]">Department Highlights:</span>
                  <ul className="space-y-1 text-xs text-[#525252]">
                    {dept.achievements.map((ach) => (
                      <li key={ach} className="flex items-center space-x-2">
                        <Award className="w-3.5 h-3.5 text-[#800000] shrink-0" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
