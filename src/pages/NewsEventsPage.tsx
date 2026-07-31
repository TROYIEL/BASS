import React, { useState } from 'react';
import { FileText, Calendar, Search, ArrowRight, X, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { getNews, getEvents } from '../lib/cmsStore';
import { NewsItem, EventItem } from '../types';

export const NewsEventsPage: React.FC = () => {
  const news = getNews();
  const events = getEvents();

  const [activeTab, setActiveTab] = useState<'news' | 'events'>('news');
  const [query, setQuery] = useState('');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const filteredNews = news.filter(n =>
    n.title.toLowerCase().includes(query.toLowerCase()) ||
    n.category.toLowerCase().includes(query.toLowerCase()) ||
    n.excerpt.toLowerCase().includes(query.toLowerCase())
  );

  const filteredEvents = events.filter(e =>
    e.title.toLowerCase().includes(query.toLowerCase()) ||
    e.category.toLowerCase().includes(query.toLowerCase()) ||
    e.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner Tile */}
      <section className="bg-[#800000] text-white rounded-3xl p-8 sm:p-12 border border-[#990000] shadow-sm text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">Campus Bulletin</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">News & Upcoming Events</h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
            Stay informed with official school announcements, academic achievements, spiritual emphasis weeks, and sports fixtures.
          </p>
        </div>
      </section>

      {/* Controls & Search */}
      <section className="bg-white border border-[#e5e5e0] rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="inline-flex space-x-2 bg-[#f9f9f5] p-1.5 rounded-full border border-[#e5e5e0]">
            <button
              onClick={() => setActiveTab('news')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center space-x-2 ${
                activeTab === 'news' ? 'bg-[#800000] text-white shadow-xs' : 'text-[#525252] hover:text-[#1a1a1a]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>News & Articles ({news.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('events')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center space-x-2 ${
                activeTab === 'events' ? 'bg-[#800000] text-white shadow-xs' : 'text-[#525252] hover:text-[#1a1a1a]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Upcoming Events ({events.length})</span>
            </button>
          </div>

          <div className="w-full sm:w-72 bg-[#f9f9f5] border border-[#e5e5e0] rounded-full px-4 py-2.5 flex items-center space-x-2">
            <Search className="w-4 h-4 text-[#888888]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search news or events..."
              className="w-full bg-transparent text-xs text-[#1a1a1a] placeholder-[#888888] focus:outline-none"
            />
          </div>

        </div>
      </section>

      {/* NEWS TAB */}
      {activeTab === 'news' && (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedNews(item)}
              className="bg-white border border-[#e5e5e0] rounded-3xl overflow-hidden hover:border-[#800000]/40 transition-all cursor-pointer space-y-4 flex flex-col justify-between group shadow-xs"
            >
              <div>
                <div className="h-52 overflow-hidden relative bg-[#f9f9f5]">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 text-[10px] font-bold bg-[#800000] text-white px-3 py-1 rounded-full border border-white/20">
                    {item.category}
                  </span>
                </div>

                <div className="p-6 space-y-2">
                  <div className="text-[10px] text-[#666666] font-medium">
                    {item.date} • By {item.author}
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#1a1a1a] group-hover:text-[#800000] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#525252] line-clamp-3 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 text-xs font-bold text-[#800000] flex items-center space-x-1">
                <span>Read Full Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </section>
      )}

      {/* EVENTS TAB */}
      {activeTab === 'events' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-4 hover:border-[#800000]/40 transition-all flex flex-col justify-between shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#800000] bg-[#800000]/10 px-3 py-1 rounded-full uppercase">
                    {evt.category}
                  </span>
                  <span className="text-xs text-[#666666] font-medium">{evt.date}</span>
                </div>

                <h3 className="font-serif font-bold text-xl text-[#1a1a1a]">{evt.title}</h3>
                <p className="text-xs text-[#525252] leading-relaxed">{evt.description}</p>
              </div>

              <div className="pt-3 border-t border-[#e5e5e0] space-y-1.5 text-xs text-[#666666]">
                <div className="flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5 text-[#800000]" />
                  <span>Time: {evt.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-3.5 h-3.5 text-[#800000]" />
                  <span>Venue: {evt.location}</span>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* ARTICLE READER MODAL */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 bg-[#1a1a1a]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#e5e5e0] rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-[#800000] uppercase">{selectedNews.category}</span>
                <h2 className="font-serif font-bold text-2xl text-[#1a1a1a] mt-1">{selectedNews.title}</h2>
                <div className="text-xs text-[#666666] mt-1">{selectedNews.date} • By {selectedNews.author}</div>
              </div>
              <button
                onClick={() => setSelectedNews(null)}
                className="p-1.5 rounded-full bg-[#f9f9f5] text-[#525252] hover:text-[#1a1a1a] border border-[#e5e5e0]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <img
              src={selectedNews.imageUrl}
              alt={selectedNews.title}
              className="w-full h-64 object-cover rounded-2xl border border-[#e5e5e0]"
              referrerPolicy="no-referrer"
            />

            <div className="text-xs sm:text-sm text-[#262626] whitespace-pre-wrap leading-relaxed space-y-4">
              {selectedNews.content}
            </div>

            <button
              onClick={() => setSelectedNews(null)}
              className="w-full bg-[#800000] hover:bg-[#990000] text-white font-bold text-xs py-3 rounded-full"
            >
              Close Article
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
