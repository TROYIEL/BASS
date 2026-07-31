import React, { useState } from 'react';
import { GraduationCap, Calculator, CheckCircle2, FileText, Download, Send, Sparkles, Shield, User, Phone, Mail, Home } from 'lucide-react';
import { FEE_STRUCTURE } from '../data/initialData';
import { saveApplication } from '../lib/cmsStore';

interface AdmissionsPageProps {
  onNavigate: (page: string) => void;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({ onNavigate }) => {
  // Calculator state
  const [selectedLevelIndex, setSelectedLevelIndex] = useState(0);
  const [boardingType, setBoardingType] = useState<'Boarding' | 'Day'>('Boarding');

  // Application Form State
  const [formData, setFormData] = useState({
    studentName: '',
    gender: 'Male' as 'Male' | 'Female',
    dateOfBirth: '',
    level: 'S.1' as 'S.1' | 'S.2' | 'S.3' | 'S.4' | 'S.5' | 'S.6',
    combination: '',
    previousSchool: '',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    residence: '',
    boardingType: 'Boarding' as 'Boarding' | 'Day',
  });

  const [submittedApp, setSubmittedApp] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedFeeItem = FEE_STRUCTURE[selectedLevelIndex];
  const tuitionAmount = boardingType === 'Boarding' ? selectedFeeItem.tuitionBoarding : selectedFeeItem.tuitionDay;
  const totalFees = tuitionAmount + selectedFeeItem.developmentFee + selectedFeeItem.medicalFee + selectedFeeItem.libraryFee;
  const usdEquivalent = Math.round(totalFees / 3700);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.parentPhone) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const saved = saveApplication(formData);
      setSubmittedApp(saved);
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner Tile */}
      <section className="bg-[#800000] text-white rounded-3xl p-8 sm:p-12 border border-[#990000] shadow-sm text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">2026 / 2027 Academic Year</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">Admissions & Fee Portal</h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
            Join the Bugema Adventist Secondary School family. Explore fee structures, calculate term expenses, or apply online today.
          </p>
        </div>
      </section>

      {/* 1. ADMISSION PROCESS STEPS */}
      <section className="space-y-4">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-[#800000]">Step-by-Step Enrollment</span>
          <h2 className="text-3xl font-serif font-bold text-[#1a1a1a]">How to Join Bugema SS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-3 relative shadow-xs">
            <span className="w-8 h-8 rounded-full bg-[#800000] text-white font-bold text-sm flex items-center justify-center">1</span>
            <h3 className="font-serif font-bold text-base text-[#1a1a1a]">Online Application</h3>
            <p className="text-xs text-[#666666] leading-relaxed">Fill out the online application form below or visit the campus administration block.</p>
          </div>

          <div className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-3 relative shadow-xs">
            <span className="w-8 h-8 rounded-full bg-[#800000] text-white font-bold text-sm flex items-center justify-center">2</span>
            <h3 className="font-serif font-bold text-base text-[#1a1a1a]">Document Review</h3>
            <p className="text-xs text-[#666666] leading-relaxed">Submit PLE result slip (for S.1) or UCE result slip (for S.5) along with recommendation letter.</p>
          </div>

          <div className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-3 relative shadow-xs">
            <span className="w-8 h-8 rounded-full bg-[#800000] text-white font-bold text-sm flex items-center justify-center">3</span>
            <h3 className="font-serif font-bold text-base text-[#1a1a1a]">Admission Slip Issued</h3>
            <p className="text-xs text-[#666666] leading-relaxed">Upon approval, receive official joining instructions, health forms, and school bank slips.</p>
          </div>

          <div className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-3 relative shadow-xs">
            <span className="w-8 h-8 rounded-full bg-[#800000] text-white font-bold text-sm flex items-center justify-center">4</span>
            <h3 className="font-serif font-bold text-base text-[#1a1a1a]">Reporting & Hostel</h3>
            <p className="text-xs text-[#666666] leading-relaxed">Report on orientation day with bank payment clearance and required boarding gear.</p>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE FEE CALCULATOR */}
      <section className="bg-white border border-[#e5e5e0] rounded-3xl p-8 sm:p-12 space-y-8 shadow-xs">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e5e5e0] pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#800000] flex items-center space-x-1.5">
              <Calculator className="w-4 h-4" />
              <span>Interactive Fee Estimator</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1a1a1a] mt-1">Calculate School Fees Per Term</h2>
          </div>

          <button
            onClick={() => onNavigate('downloads')}
            className="bg-[#f9f9f5] hover:bg-[#e5e5e0] text-[#800000] font-bold text-xs px-4 py-2.5 rounded-full border border-[#e5e5e0] transition-colors flex items-center space-x-2 self-start md:self-auto"
          >
            <Download className="w-4 h-4 text-[#800000]" />
            <span>Download Official Fee Structure PDF</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Select Level */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#1a1a1a] uppercase tracking-wider">Select Class Level:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {FEE_STRUCTURE.map((item, idx) => (
                  <button
                    key={item.classLevel}
                    onClick={() => setSelectedLevelIndex(idx)}
                    className={`p-3 rounded-2xl text-xs text-left font-medium transition-all border ${
                      selectedLevelIndex === idx
                        ? 'bg-[#800000] text-white font-bold border-[#800000] shadow-xs'
                        : 'bg-[#f9f9f5] text-[#262626] border-[#e5e5e0] hover:border-[#800000]/40'
                    }`}
                  >
                    {item.classLevel}
                  </button>
                ))}
              </div>
            </div>

            {/* Select Boarding vs Day */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#1a1a1a] uppercase tracking-wider">Select Accommodation Type:</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setBoardingType('Boarding')}
                  className={`p-3.5 rounded-2xl text-xs font-bold transition-all border text-center ${
                    boardingType === 'Boarding'
                      ? 'bg-[#800000] text-white border-[#800000] shadow-xs'
                      : 'bg-[#f9f9f5] text-[#262626] border-[#e5e5e0] hover:border-[#800000]/40'
                  }`}
                >
                  Boarding Scholar (Full Hostel)
                </button>

                <button
                  onClick={() => setBoardingType('Day')}
                  className={`p-3.5 rounded-2xl text-xs font-bold transition-all border text-center ${
                    boardingType === 'Day'
                      ? 'bg-[#800000] text-white border-[#800000] shadow-xs'
                      : 'bg-[#f9f9f5] text-[#262626] border-[#e5e5e0] hover:border-[#800000]/40'
                  }`}
                >
                  Day Scholar
                </button>
              </div>
            </div>

          </div>

          {/* Calculated Breakdown Display */}
          <div className="lg:col-span-6 bg-[#f9f9f5] border border-[#e5e5e0] p-6 sm:p-8 rounded-3xl space-y-6">
            
            <div className="border-b border-[#e5e5e0] pb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#800000]">Term Expense Summary</h3>
              <p className="text-xs text-[#525252] mt-0.5">{selectedFeeItem.classLevel} • {boardingType}</p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-[#525252]">
                <span>Tuition & Accommodation:</span>
                <span className="font-bold text-[#1a1a1a]">UGX {tuitionAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#525252]">
                <span>Development Fund:</span>
                <span className="font-bold text-[#1a1a1a]">UGX {selectedFeeItem.developmentFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#525252]">
                <span>Medical & Campus Infirmary:</span>
                <span className="font-bold text-[#1a1a1a]">UGX {selectedFeeItem.medicalFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#525252]">
                <span>Library & ICT Access:</span>
                <span className="font-bold text-[#1a1a1a]">UGX {selectedFeeItem.libraryFee.toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#e5e5e0] flex items-end justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#666666]">Total Term Fees:</span>
                <div className="text-2xl sm:text-3xl font-serif font-black text-[#800000]">
                  UGX {totalFees.toLocaleString()}
                </div>
                <div className="text-[11px] text-[#666666]">Approx. USD ${usdEquivalent}</div>
              </div>

              <a
                href="#application-form"
                className="bg-[#800000] hover:bg-[#990000] text-white font-bold text-xs px-5 py-3 rounded-full transition-colors shadow-xs"
              >
                Proceed to Apply
              </a>
            </div>

          </div>

        </div>

      </section>

      {/* 3. ONLINE APPLICATION FORM */}
      <section id="application-form" className="max-w-4xl mx-auto">
        <div className="bg-white border border-[#e5e5e0] rounded-3xl p-8 sm:p-12 space-y-8 shadow-xs">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#800000]">Online Intake Portal</span>
            <h2 className="text-3xl font-serif font-bold text-[#1a1a1a]">Online Admission Application</h2>
            <p className="text-xs text-[#666666]">Please fill in accurate candidate details. Our admissions team will get back to you within 24 hours.</p>
          </div>

          {submittedApp ? (
            <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-3xl text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#1a1a1a]">Application Received!</h3>
              <p className="text-xs text-[#525252] max-w-md mx-auto">
                Thank you for applying to Bugema Adventist Secondary School. Your application reference number is <strong className="text-[#800000]">{submittedApp.id}</strong>.
              </p>

              <div className="bg-[#f9f9f5] border border-[#e5e5e0] p-4 rounded-2xl text-left text-xs space-y-2 max-w-md mx-auto text-[#262626]">
                <div><strong>Candidate:</strong> {submittedApp.studentName}</div>
                <div><strong>Target Level:</strong> {submittedApp.level} ({submittedApp.boardingType})</div>
                <div><strong>Parent Contact:</strong> {submittedApp.parentPhone}</div>
                <div><strong>Status:</strong> <span className="text-[#800000] font-bold">{submittedApp.status}</span></div>
              </div>

              <div className="pt-2 flex justify-center space-x-3">
                <button
                  onClick={() => setSubmittedApp(null)}
                  className="bg-[#800000] text-white font-bold text-xs px-5 py-2.5 rounded-full"
                >
                  Submit Another Application
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-[#1a1a1a]">Candidate Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    placeholder="e.g. Samuel Mukasa"
                    className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] placeholder-[#888888] focus:outline-none focus:border-[#800000]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-[#1a1a1a]">Gender *</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] focus:outline-none focus:border-[#800000]"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-[#1a1a1a]">Target Class Level *</label>
                  <select
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value as any })}
                    className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] focus:outline-none focus:border-[#800000]"
                  >
                    <option value="S.1">Senior 1 (S.1)</option>
                    <option value="S.2">Senior 2 (S.2)</option>
                    <option value="S.3">Senior 3 (S.3)</option>
                    <option value="S.4">Senior 4 (S.4)</option>
                    <option value="S.5">Senior 5 (S.5 A-Level)</option>
                    <option value="S.6">Senior 6 (S.6 Candidate)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-[#1a1a1a]">Accommodation Choice *</label>
                  <select
                    value={formData.boardingType}
                    onChange={(e) => setFormData({ ...formData, boardingType: e.target.value as any })}
                    className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] focus:outline-none focus:border-[#800000]"
                  >
                    <option value="Boarding">Boarding Scholar</option>
                    <option value="Day">Day Scholar</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#1a1a1a]">Previous School Attended *</label>
                <input
                  type="text"
                  required
                  value={formData.previousSchool}
                  onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                  placeholder="e.g. Bugema Boarding Primary School"
                  className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] placeholder-[#888888] focus:outline-none focus:border-[#800000]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-[#1a1a1a]">Parent / Guardian Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    placeholder="e.g. Dr. Arthur Mukasa"
                    className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] placeholder-[#888888] focus:outline-none focus:border-[#800000]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-[#1a1a1a]">Parent Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.parentPhone}
                    onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                    placeholder="e.g. +256 772 123456"
                    className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] placeholder-[#888888] focus:outline-none focus:border-[#800000]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#1a1a1a]">Parent Email Address</label>
                <input
                  type="email"
                  value={formData.parentEmail}
                  onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })}
                  placeholder="e.g. amukasa@gmail.com"
                  className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] placeholder-[#888888] focus:outline-none focus:border-[#800000]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#800000] hover:bg-[#990000] text-white font-bold text-xs uppercase tracking-wider py-4 rounded-full transition-all flex items-center justify-center space-x-2 shadow-xs"
              >
                <Send className="w-4 h-4 text-[#d4af37]" />
                <span>{isSubmitting ? 'Submitting Application...' : 'Submit Application Now'}</span>
              </button>

            </form>
          )}

        </div>
      </section>

    </div>
  );
};
