import React, { useState, useEffect } from 'react';
import { Search, X, FileText, Calendar, BookOpen, Users, ArrowRight } from 'lucide-react';
import { getNews, getEvents, getDownloads, getStaff } from '../../lib/cmsStore';
import { DEPARTMENTS } from '../../data/initialData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const news = getNews().filter(n => 
    n.title.toLowerCase().includes(query.toLowerCase()) || 
    n.excerpt.toLowerCase().includes(query.toLowerCase())
  );

  const events = getEvents().filter(e => 
    e.title.toLowerCase().includes(query.toLowerCase()) || 
    e.description.toLowerCase().includes(query.toLowerCase())
  );

  const downloads = getDownloads().filter(d => 
    d.title.toLowerCase().includes(query.toLowerCase()) || 
    d.category.toLowerCase().includes(query.toLowerCase())
  );

  const staff = getStaff().filter(s => 
    s.name.toLowerCase().includes(query.toLowerCase()) || 
    s.role.toLowerCase().includes(query.toLowerCase())
  );

  const depts = DEPARTMENTS.filter(d => 
    d.name.toLowerCase().includes(query.toLowerCase()) || 
    d.subjects.some(s => s.toLowerCase().includes(query.toLowerCase()))
  );

  const hasResults = query.trim().length > 0 && (
    news.length > 0 || events.length > 0 || downloads.length > 0 || staff.length > 0 || depts.length > 0
  );

  const handleSelect = (page: string) => {
    onNavigate(page);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-20 px-4 animate-in fade-in duration-150">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-800 flex items-center space-x-3 bg-slate-950">
          <Search className="w-5 h-5 text-amber-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news, events, fees, admissions, subjects, staff..."
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none"
            autoFocus
          />
          <button 
            onClick={onClose}
            className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="p-4 overflow-y-auto space-y-6 text-sm">
          {query.trim().length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <p className="text-slate-400 text-xs">Search quick shortcuts:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Fee Structure', 'UNEB Results', 'Boarding Requirements', 'A-Level Combinations', 'Chapel Schedule'].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-xs text-amber-300 border border-slate-700/60 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : !hasResults ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              No results found for "{query}". Try checking your spelling or search another keyword.
            </div>
          ) : (
            <>
              {/* News */}
              {news.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
                    <FileText className="w-3.5 h-3.5" />
                    <span>News & Articles ({news.length})</span>
                  </div>
                  {news.slice(0, 3).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelect('news')}
                      className="w-full p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800 text-left transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <div className="text-slate-200 font-medium group-hover:text-amber-300">{item.title}</div>
                        <div className="text-xs text-slate-400 mt-0.5 line-clamp-1">{item.excerpt}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
              )}

              {/* Events */}
              {events.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Events ({events.length})</span>
                  </div>
                  {events.slice(0, 3).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelect('news')}
                      className="w-full p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800 text-left transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <div className="text-slate-200 font-medium group-hover:text-amber-300">{item.title}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{item.date} • {item.location}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
              )}

              {/* Departments */}
              {depts.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Academic Departments ({depts.length})</span>
                  </div>
                  {depts.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => handleSelect('academics')}
                      className="w-full p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800 text-left transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <div className="text-slate-200 font-medium group-hover:text-amber-300">{d.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5">Head: {d.headOfDept}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
              )}

              {/* Staff */}
              {staff.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
                    <Users className="w-3.5 h-3.5" />
                    <span>Staff & Administration ({staff.length})</span>
                  </div>
                  {staff.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => handleSelect('about')}
                      className="w-full p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800 text-left transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <div className="text-slate-200 font-medium group-hover:text-amber-300">{s.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{s.role} • {s.department}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="p-3 bg-slate-950 border-t border-slate-800 text-center text-xs text-slate-500">
          Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">ESC</kbd> to close
        </div>

      </div>
    </div>
  );
};
