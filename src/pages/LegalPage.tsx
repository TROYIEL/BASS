import React from 'react';
import { ShieldCheck, Lock, FileText } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner Tile */}
      <section className="bg-[#800000] text-white rounded-3xl p-8 sm:p-12 border border-[#990000] shadow-sm text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">Legal Policies</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">
            {type === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
          </h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
            Official guidelines governing student data protection, website usage, and administrative compliance.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto w-full">
        <div className="bg-white border border-[#e5e5e0] p-8 sm:p-12 rounded-3xl space-y-6 text-xs text-[#525252] leading-relaxed font-normal shadow-xs">
          
          {type === 'privacy' ? (
            <>
              <h2 className="text-xl font-serif font-bold text-[#1a1a1a]">Data Protection & Student Privacy Notice</h2>
              <p>
                Bugema Adventist Secondary School ("Bugema SS") respects the privacy of our students, parents, guardians, and web visitors. This Privacy Policy outlines how candidate data collected via our online admissions portal is stored and processed.
              </p>
              
              <h3 className="text-xs font-bold text-[#800000] uppercase tracking-wider">1. Information We Collect</h3>
              <p>
                When you submit an admission application or contact form, we collect candidate names, dates of birth, academic performance history, parent phone numbers, and email addresses.
              </p>

              <h3 className="text-xs font-bold text-[#800000] uppercase tracking-wider">2. How Information is Used</h3>
              <p>
                All submitted information is strictly utilized by the School Admissions Committee to process enrollment, communicate admission status, and maintain official UNEB candidate registers.
              </p>

              <h3 className="text-xs font-bold text-[#800000] uppercase tracking-wider">3. Data Protection</h3>
              <p>
                Candidate data is stored securely and is never sold, rented, or shared with third-party marketing companies.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-xl font-serif font-bold text-[#1a1a1a]">Terms of Website Service</h2>
              <p>
                By accessing and utilizing the official website of Bugema Adventist Secondary School, you agree to comply with the following terms and conditions.
              </p>

              <h3 className="text-xs font-bold text-[#800000] uppercase tracking-wider">1. Official Content & Intellectual Property</h3>
              <p>
                All logos, school badges, photographs, prospectuses, and academic publications are the property of Bugema Adventist Secondary School and protected by copyright laws.
              </p>

              <h3 className="text-xs font-bold text-[#800000] uppercase tracking-wider">2. Online Fee Payment Guidelines</h3>
              <p>
                Parents and guardians are advised to make fee deposits solely into designated school bank accounts specified on official bank slips. The school is not responsible for funds sent to unverified numbers.
              </p>
            </>
          )}

        </div>
      </section>

    </div>
  );
};
