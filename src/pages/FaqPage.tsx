import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search } from 'lucide-react';

export const FaqPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [query, setQuery] = useState('');

  const faqs = [
    {
      q: 'What is the Sabbath policy at Bugema Adventist Secondary School?',
      a: 'As a Seventh-day Adventist institution, Sabbath is observed from Friday sunset to Saturday sunset. During this sacred time, academic classes and sports cease, and students participate in vespers, Sabbath school, divine worship, and sacred concerts. All boarders and day scholars attending on Saturday are expected to honor Sabbath sanctity.'
    },
    {
      q: 'What are the PLE aggregate cut-off points for Senior One (S.1) entry?',
      a: 'Bugema SS admits S.1 candidates with PLE scores between Aggregate 4 and Aggregate 14. Candidates with strong science and English backgrounds are given priority.'
    },
    {
      q: 'Are non-Adventist students allowed to enroll?',
      a: 'Yes! Bugema SS welcomes students of all religious denominations. However, all students must respect and adhere to the school code of conduct, Sabbath observance, and spiritual dress guidelines.'
    },
    {
      q: 'What meal options are served in the boarding dining hall?',
      a: 'We serve wholesome, strictly vegetarian meals including rice, posho, beans, matooke, groundnut sauce, vegetables, fresh fruit, and soy porridge.'
    },
    {
      q: 'How are school fees paid?',
      a: 'School fees are paid directly into official Bugema Adventist SS bank accounts at Centenary Bank, Stanbic Bank, or via MTN/Airtel MoMo Pay. Cash payments at school are strictly prohibited for security.'
    }
  ];

  const filtered = faqs.filter(f =>
    f.q.toLowerCase().includes(query.toLowerCase()) ||
    f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner Tile */}
      <section className="bg-[#800000] text-white rounded-3xl p-8 sm:p-12 border border-[#990000] shadow-sm text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">Help & Support</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">Frequently Asked Questions</h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
            Find quick answers regarding admissions, fee payments, Sabbath guidelines, and boarding requirements.
          </p>
        </div>
      </section>

      {/* Search Bar */}
      <section className="bg-white border border-[#e5e5e0] rounded-3xl p-4 max-w-3xl mx-auto w-full shadow-xs">
        <div className="bg-[#f9f9f5] border border-[#e5e5e0] rounded-full px-4 py-2.5 flex items-center space-x-3">
          <Search className="w-4 h-4 text-[#800000] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search FAQs..."
            className="w-full bg-transparent text-xs text-[#1a1a1a] placeholder-[#888888] focus:outline-none"
          />
        </div>
      </section>

      {/* Accordion List */}
      <section className="max-w-3xl mx-auto w-full space-y-4">
        {filtered.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.q}
              className="bg-white border border-[#e5e5e0] rounded-3xl overflow-hidden transition-all shadow-xs"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full p-5 text-left flex items-center justify-between font-serif font-bold text-sm text-[#1a1a1a] hover:text-[#800000] transition-colors"
              >
                <span>{item.q}</span>
                <ChevronDown className={`w-5 h-5 text-[#800000] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 text-xs text-[#525252] leading-relaxed border-t border-[#e5e5e0] pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </section>

    </div>
  );
};
