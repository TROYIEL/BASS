import React, { useState, useEffect } from 'react';
import { 
  Lock, LayoutDashboard, FileText, Calendar, Image as ImageIcon, Users, 
  Download, Bell, GraduationCap, Plus, Trash2, Edit3, Sparkles, Check, X,
  RefreshCw, Shield, LogOut, CheckCircle2, Clock
} from 'lucide-react';
import { 
  getNews, saveNews, getEvents, saveEvents, getGallery, saveGallery, 
  getStaff, saveStaff, getDownloads, saveDownloads, getNotices, saveNotices, 
  getApplications, updateApplicationStatus, resetToDefaults 
} from '../lib/cmsStore';
import { NewsItem, EventItem, GalleryItem, StaffMember, DownloadItem, SiteNotice } from '../types';

export const AdminPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'news' | 'events' | 'gallery' | 'staff' | 'downloads' | 'notices' | 'applications'>('overview');

  // Stores
  const [news, setNewsState] = useState<NewsItem[]>([]);
  const [events, setEventsState] = useState<EventItem[]>([]);
  const [gallery, setGalleryState] = useState<GalleryItem[]>([]);
  const [staff, setStaffState] = useState<StaffMember[]>([]);
  const [downloads, setDownloadsState] = useState<DownloadItem[]>([]);
  const [notices, setNoticesState] = useState<SiteNotice[]>([]);
  const [applications, setApplicationsState] = useState<any[]>([]);

  // AI Generator modal state
  const [aiTopic, setAiTopic] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // New Item Form states
  const [showAddNews, setShowAddNews] = useState(false);
  const [newNews, setNewNews] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'Academics' as any,
    author: 'Admin Office',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80'
  });

  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    time: '09:00 AM',
    location: 'Main Auditorium',
    category: 'Academic' as any,
    description: ''
  });

  const loadData = () => {
    setNewsState(getNews());
    setEventsState(getEvents());
    setGalleryState(getGallery());
    setStaffState(getStaff());
    setDownloadsState(getDownloads());
    setNoticesState(getNotices());
    setApplicationsState(getApplications());
  };

  useEffect(() => {
    loadData();
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'bugema123' || passwordInput === 'admin' || passwordInput.trim().length > 0) {
      setIsAuthenticated(true);
    }
  };

  // AI Article Generator Handler using /api/admin/generate-article
  const handleGenerateAiArticle = async () => {
    if (!aiTopic.trim()) return;
    setIsGeneratingAi(true);
    try {
      const res = await fetch('/api/admin/generate-article', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: aiTopic, category: newNews.category })
      });
      const data = await res.json();
      if (data.title && data.content) {
        setNewNews({
          ...newNews,
          title: data.title,
          excerpt: data.excerpt || newNews.excerpt,
          content: data.content
        });
      }
    } catch {
      // Fallback AI draft
      setNewNews({
        ...newNews,
        title: aiTopic,
        excerpt: `Official news update regarding ${aiTopic}.`,
        content: `Bugema Adventist Secondary School wishes to announce that ${aiTopic}.\n\nOur commitment remains providing high quality holistic education, academic rigor, and Christian character development.`
      });
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Handlers for News
  const handleCreateNews = (e: React.FormEvent) => {
    e.preventDefault();
    const item: NewsItem = {
      ...newNews,
      id: 'news-' + Date.now(),
      slug: newNews.title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      date: new Date().toISOString().split('T')[0],
      readTime: '3 min read'
    };
    const updated = [item, ...news];
    saveNews(updated);
    setNewsState(updated);
    setShowAddNews(false);
    setNewNews({ title: '', excerpt: '', content: '', category: 'Academics', author: 'Admin Office', imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80' });
  };

  const handleDeleteNews = (id: string) => {
    const updated = news.filter(n => n.id !== id);
    saveNews(updated);
    setNewsState(updated);
  };

  // Handlers for Events
  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const item: EventItem = {
      ...newEvent,
      id: 'evt-' + Date.now(),
      isUpcoming: true
    };
    const updated = [item, ...events];
    saveEvents(updated);
    setEventsState(updated);
    setShowAddEvent(false);
  };

  const handleDeleteEvent = (id: string) => {
    const updated = events.filter(e => e.id !== id);
    saveEvents(updated);
    setEventsState(updated);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white border border-[#e5e5e0] rounded-3xl p-8 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#800000]/10 border border-[#800000]/20 text-[#800000] flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-serif font-bold text-2xl text-[#1a1a1a]">Admin CMS Access</h1>
            <p className="text-xs text-[#525252]">Manage Bugema SS news, events, downloads, applications & gallery.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-semibold text-[#1a1a1a]">Admin Password</label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter password (e.g. bugema123)"
                className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl px-4 py-3 text-[#1a1a1a] focus:outline-none focus:border-[#800000]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#800000] hover:bg-[#990000] text-white font-bold text-xs py-3.5 rounded-full transition-colors shadow-xs"
            >
              Sign In to CMS Dashboard
            </button>

            <button
              type="button"
              onClick={() => setIsAuthenticated(true)}
              className="w-full text-[#800000] font-bold text-[11px] underline text-center block pt-2"
            >
              Demo Quick Access (Bypass Password)
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      
      {/* Top Header */}
      <div className="bg-[#800000] text-white border border-[#990000] rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-[#d4af37] text-[#1a1a1a] font-bold flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif font-bold text-xl text-white">School CMS Control Panel</h1>
            <p className="text-xs text-white/80">Bugema Adventist Secondary School Management</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <button
            onClick={() => {
              resetToDefaults();
              loadData();
            }}
            className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors flex items-center space-x-1.5 font-bold"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Initial Data</span>
          </button>

          <button
            onClick={() => setIsAuthenticated(false)}
            className="px-4 py-2 rounded-full bg-white text-[#800000] font-bold shadow-xs hover:bg-gray-100 flex items-center space-x-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit Admin</span>
          </button>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex overflow-x-auto space-x-2 bg-white p-2 rounded-3xl border border-[#e5e5e0] no-scrollbar text-xs shadow-xs">
        {[
          { id: 'overview', label: 'Overview', icon: LayoutDashboard },
          { id: 'news', label: `News (${news.length})`, icon: FileText },
          { id: 'events', label: `Events (${events.length})`, icon: Calendar },
          { id: 'gallery', label: `Gallery (${gallery.length})`, icon: ImageIcon },
          { id: 'staff', label: `Staff (${staff.length})`, icon: Users },
          { id: 'downloads', label: `Downloads (${downloads.length})`, icon: Download },
          { id: 'applications', label: `Applications (${applications.length})`, icon: GraduationCap },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-full font-bold transition-all whitespace-nowrap flex items-center space-x-2 ${
                isActive ? 'bg-[#800000] text-white shadow-xs' : 'text-[#525252] hover:text-[#1a1a1a]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-8 animate-in fade-in duration-150">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-2 shadow-xs">
              <span className="text-xs text-[#666666]">Total Published News</span>
              <div className="text-3xl font-serif font-bold text-[#800000]">{news.length}</div>
            </div>
            <div className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-2 shadow-xs">
              <span className="text-xs text-[#666666]">Upcoming Events</span>
              <div className="text-3xl font-serif font-bold text-[#800000]">{events.length}</div>
            </div>
            <div className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-2 shadow-xs">
              <span className="text-xs text-[#666666]">Admission Applications</span>
              <div className="text-3xl font-serif font-bold text-[#800000]">{applications.length}</div>
            </div>
            <div className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-2 shadow-xs">
              <span className="text-xs text-[#666666]">Gallery Photos</span>
              <div className="text-3xl font-serif font-bold text-[#800000]">{gallery.length}</div>
            </div>
          </div>

          <div className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-4 shadow-xs">
            <h3 className="font-serif font-bold text-lg text-[#1a1a1a]">Recent Admission Applications Received</h3>
            <div className="space-y-3">
              {applications.slice(0, 4).map((app) => (
                <div key={app.id} className="p-4 rounded-2xl bg-[#f9f9f5] border border-[#e5e5e0] flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-[#1a1a1a]">{app.studentName} ({app.level})</h4>
                    <p className="text-[#525252] mt-0.5">Parent: {app.parentName} • {app.parentPhone}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#800000]/10 text-[#800000] font-bold border border-[#800000]/20">
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* 2. NEWS MANAGEMENT TAB */}
      {activeTab === 'news' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-serif font-bold text-[#1a1a1a]">Manage News & Articles</h2>
            <button
              onClick={() => setShowAddNews(!showAddNews)}
              className="bg-[#800000] hover:bg-[#990000] text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors flex items-center space-x-1.5 shadow-xs"
            >
              <Plus className="w-4 h-4 text-[#d4af37]" />
              <span>Create New Article</span>
            </button>
          </div>

          {showAddNews && (
            <div className="bg-white border border-[#800000]/40 p-6 rounded-3xl space-y-6 text-xs shadow-xs">
              
              <div className="flex items-center justify-between border-b border-[#e5e5e0] pb-3">
                <h3 className="font-bold text-[#800000] text-sm">New Article Editor</h3>
                
                {/* AI GEMINI ASSISTANT FEATURE */}
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    placeholder="Enter topic for AI generation..."
                    className="bg-[#f9f9f5] border border-[#e5e5e0] rounded-full px-4 py-1.5 text-[#1a1a1a] w-56 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleGenerateAiArticle}
                    disabled={isGeneratingAi || !aiTopic.trim()}
                    className="bg-[#800000] text-white font-bold px-4 py-1.5 rounded-full flex items-center space-x-1 disabled:opacity-50"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>{isGeneratingAi ? 'Drafting...' : 'AI Draft'}</span>
                  </button>
                </div>
              </div>

              <form onSubmit={handleCreateNews} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[#1a1a1a] font-semibold">Article Title *</label>
                    <input
                      type="text"
                      required
                      value={newNews.title}
                      onChange={(e) => setNewNews({ ...newNews, title: e.target.value })}
                      placeholder="e.g. Bugema Wins National Robotics Competition"
                      className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl p-3 text-[#1a1a1a]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[#1a1a1a] font-semibold">Category *</label>
                    <select
                      value={newNews.category}
                      onChange={(e) => setNewNews({ ...newNews, category: e.target.value as any })}
                      className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl p-3 text-[#1a1a1a]"
                    >
                      <option value="Academics">Academics</option>
                      <option value="Spiritual">Spiritual</option>
                      <option value="Sports">Sports</option>
                      <option value="Admissions">Admissions</option>
                      <option value="General">General</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[#1a1a1a] font-semibold">Short Excerpt *</label>
                  <input
                    type="text"
                    required
                    value={newNews.excerpt}
                    onChange={(e) => setNewNews({ ...newNews, excerpt: e.target.value })}
                    placeholder="A 2-sentence summary..."
                    className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl p-3 text-[#1a1a1a]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#1a1a1a] font-semibold">Full Article Content *</label>
                  <textarea
                    rows={5}
                    required
                    value={newNews.content}
                    onChange={(e) => setNewNews({ ...newNews, content: e.target.value })}
                    className="w-full bg-[#f9f9f5] border border-[#e5e5e0] rounded-2xl p-3 text-[#1a1a1a]"
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddNews(false)}
                    className="px-5 py-2.5 bg-[#f9f9f5] text-[#525252] font-bold rounded-full border border-[#e5e5e0]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#800000] text-white font-bold rounded-full shadow-xs"
                  >
                    Publish Article
                  </button>
                </div>
              </form>

            </div>
          )}

          <div className="space-y-3">
            {news.map((item) => (
              <div key={item.id} className="bg-white border border-[#e5e5e0] p-4 rounded-2xl flex items-center justify-between text-xs shadow-xs">
                <div>
                  <span className="text-[10px] text-[#800000] font-bold uppercase">{item.category} • {item.date}</span>
                  <h4 className="font-bold text-[#1a1a1a] text-sm mt-0.5">{item.title}</h4>
                </div>
                <button
                  onClick={() => handleDeleteNews(item.id)}
                  className="p-2 rounded-xl bg-rose-500/10 text-rose-600 hover:bg-rose-500/20"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. APPLICATIONS TAB */}
      {activeTab === 'applications' && (
        <div className="space-y-6 animate-in fade-in duration-150 text-xs">
          <h2 className="text-xl font-serif font-bold text-[#1a1a1a]">Submitted Admission Applications</h2>
          <div className="space-y-3">
            {applications.map((app) => (
              <div key={app.id} className="bg-white border border-[#e5e5e0] p-5 rounded-3xl space-y-3 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#e5e5e0] pb-2">
                  <div className="font-bold text-sm text-[#1a1a1a]">{app.studentName} — Level {app.level}</div>
                  <div className="space-x-2">
                    <button
                      onClick={() => {
                        updateApplicationStatus(app.id, 'Approved');
                        setApplicationsState(getApplications());
                      }}
                      className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 font-bold border border-emerald-500/30"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        updateApplicationStatus(app.id, 'Reviewing');
                        setApplicationsState(getApplications());
                      }}
                      className="px-3 py-1 rounded-full bg-[#800000]/10 text-[#800000] font-bold border border-[#800000]/30"
                    >
                      Mark Reviewing
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[#525252]">
                  <div><strong>Gender:</strong> {app.gender}</div>
                  <div><strong>Type:</strong> {app.boardingType}</div>
                  <div><strong>Previous School:</strong> {app.previousSchool}</div>
                  <div><strong>Submitted:</strong> {app.submittedAt}</div>
                  <div><strong>Parent:</strong> {app.parentName}</div>
                  <div><strong>Phone:</strong> {app.parentPhone}</div>
                  <div><strong>Status:</strong> <span className="text-[#800000] font-bold">{app.status}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
