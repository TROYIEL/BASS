import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'Admissions',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner Tile */}
      <section className="bg-[#800000] text-white rounded-3xl p-8 sm:p-12 border border-[#990000] shadow-sm text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">Get in Touch</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">Contact Bugema SS Campus</h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
            We welcome inquiries from prospective parents, alumni, and community partners. Visit us in Luweero or reach out online.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Contact Details Column */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white border border-[#e5e5e0] rounded-3xl p-6 shadow-xs space-y-3">
            <h2 className="text-2xl font-serif font-bold text-[#1a1a1a]">Campus Location & Offices</h2>
            <p className="text-xs text-[#525252] font-normal leading-relaxed">
              Bugema Adventist Secondary School is situated on Bugema Hill along the Gayaza-Zirobwe road in Luweero District, 32km north of Kampala.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            
            <div className="flex items-start space-x-3 p-5 rounded-3xl bg-white border border-[#e5e5e0] shadow-xs">
              <MapPin className="w-5 h-5 text-[#800000] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-[#1a1a1a]">Physical Address</h4>
                <p className="text-[#525252] mt-0.5">Bugema, Luweero District, P.O. Box 6529 Kampala, Uganda</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-5 rounded-3xl bg-white border border-[#e5e5e0] shadow-xs">
              <Phone className="w-5 h-5 text-[#800000] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-[#1a1a1a]">Telephone Inquiries</h4>
                <p className="text-[#525252] mt-0.5">+256 392 700 100 / +256 414 530 200</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-5 rounded-3xl bg-white border border-[#e5e5e0] shadow-xs">
              <Mail className="w-5 h-5 text-[#800000] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-[#1a1a1a]">Official Email</h4>
                <p className="text-[#525252] mt-0.5">info@bugema-adventist.ac.ug</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-5 rounded-3xl bg-white border border-[#e5e5e0] shadow-xs">
              <Clock className="w-5 h-5 text-[#800000] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-[#1a1a1a]">Administration Hours</h4>
                <p className="text-[#525252] mt-0.5">Sun - Thu: 08:00 AM - 05:00 PM</p>
                <p className="text-[#525252]">Fri: 08:00 AM - 01:00 PM</p>
                <p className="text-[#800000] font-semibold mt-1">Closed Saturday (Sabbath)</p>
              </div>
            </div>

          </div>

        </div>

        {/* Form Column */}
        <div className="lg:col-span-7 bg-white border border-[#e5e5e0] p-8 sm:p-10 rounded-3xl space-y-6 shadow-xs">
          <h3 className="text-2xl font-serif font-bold text-[#1a1a1a]">Send Us a Direct Message</h3>

          {submitted ? (
            <div className="bg-[#800000]/10 border border-[#800000]/20 p-8 rounded-3xl text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#800000] mx-auto" />
              <h4 className="font-serif font-bold text-lg text-[#1a1a1a]">Message Sent Successfully!</h4>
              <p className="text-xs text-[#525252]">Thank you for contacting Bugema Adventist Secondary School. Our desk will respond shortly.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-[#800000] text-white font-bold text-xs px-5 py-2.5 rounded-full"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-[#1a1a1a]">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                    placeholder="e.g. Grace Nsubuga"
                    className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] placeholder-[#888888] focus:outline-none focus:border-[#800000]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-[#1a1a1a]">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={contactData.email}
                    onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                    placeholder="e.g. grace@gmail.com"
                    className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] placeholder-[#888888] focus:outline-none focus:border-[#800000]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-[#1a1a1a]">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={contactData.phone}
                    onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                    placeholder="+256 700 000000"
                    className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] placeholder-[#888888] focus:outline-none focus:border-[#800000]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-[#1a1a1a]">Inquiry Category *</label>
                  <select
                    value={contactData.category}
                    onChange={(e) => setContactData({ ...contactData, category: e.target.value })}
                    className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] focus:outline-none focus:border-[#800000]"
                  >
                    <option value="Admissions">Admissions & Entry Requirements</option>
                    <option value="Fees">Fees & Payment Methods</option>
                    <option value="Boarding">Boarding & Hostel Life</option>
                    <option value="Academics">Academic Curriculum</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#1a1a1a]">Your Message *</label>
                <textarea
                  rows={4}
                  required
                  value={contactData.message}
                  onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                  placeholder="Type your question or message here..."
                  className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] placeholder-[#888888] focus:outline-none focus:border-[#800000]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#800000] hover:bg-[#990000] text-white font-bold text-xs py-3.5 rounded-full transition-colors flex items-center justify-center space-x-2 shadow-xs"
              >
                <Send className="w-4 h-4" />
                <span>Send Inquiry</span>
              </button>

            </form>
          )}

        </div>

      </section>

      {/* Interactive Map View */}
      <section className="bg-white border border-[#e5e5e0] rounded-3xl p-6 space-y-4 shadow-xs">
        <div className="flex items-center space-x-2 text-[#800000] font-bold text-xs uppercase">
          <MapPin className="w-4 h-4" />
          <span>Interactive Campus Location</span>
        </div>
        <div className="w-full h-80 rounded-2xl bg-[#f9f9f5] overflow-hidden border border-[#e5e5e0] relative flex items-center justify-center">
          <iframe
            title="Bugema Adventist Secondary School Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15958.83516543152!2d32.6100!3d0.5800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177db8b211111111%3A0x1111111111111111!2sBugema!5e0!3m2!1sen!2sug!4v1620000000000!5m2!1sen!2sug"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
          />
        </div>
      </section>

    </div>
  );
};
