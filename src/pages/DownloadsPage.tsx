import React, { useState } from 'react';
import { Download, FileText, Search, CheckCircle2 } from 'lucide-react';
import { getDownloads } from '../lib/cmsStore';

export const DownloadsPage: React.FC = () => {
  const downloads = getDownloads();
  const [query, setQuery] = useState('');
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const filtered = downloads.filter(d =>
    d.title.toLowerCase().includes(query.toLowerCase()) ||
    d.category.toLowerCase().includes(query.toLowerCase()) ||
    d.description.toLowerCase().includes(query.toLowerCase())
  );

  const handleDownload = (id: string, title: string) => {
    setDownloadedId(id);
    setTimeout(() => setDownloadedId(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner Tile */}
      <section className="bg-[#800000] text-white rounded-3xl p-8 sm:p-12 border border-[#990000] shadow-sm text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">Resource Center</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">Document Download Center</h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
            Access official school admission forms, fee schedules, joining instructions, syllabi, and medical declaration documents.
          </p>
        </div>
      </section>

      {/* Search Bar */}
      <section className="bg-white border border-[#e5e5e0] rounded-3xl p-4 shadow-xs">
        <div className="max-w-xl mx-auto bg-[#f9f9f5] border border-[#e5e5e0] rounded-full px-4 py-2.5 flex items-center space-x-3">
          <Search className="w-4 h-4 text-[#800000] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documents by keyword (e.g. Fees, Medical, Prospectus)..."
            className="w-full bg-transparent text-xs text-[#1a1a1a] placeholder-[#888888] focus:outline-none"
          />
        </div>
      </section>

      {/* Download Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((doc) => (
          <div
            key={doc.id}
            className="bg-white border border-[#e5e5e0] p-6 rounded-3xl space-y-4 hover:border-[#800000]/40 transition-all flex flex-col justify-between shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#800000] bg-[#800000]/10 px-3 py-1 rounded-full uppercase">
                  {doc.category}
                </span>
                <span className="text-xs text-[#666666] font-medium">{doc.fileType} • {doc.fileSize}</span>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-3 rounded-2xl bg-[#800000]/10 text-[#800000] shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#1a1a1a]">{doc.title}</h3>
                  <p className="text-xs text-[#525252] mt-1 leading-relaxed">{doc.description}</p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#e5e5e0] flex items-center justify-between">
              <span className="text-[10px] text-[#888888]">Added: {doc.dateAdded}</span>
              <button
                onClick={() => handleDownload(doc.id, doc.title)}
                className="bg-[#800000] hover:bg-[#990000] text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors flex items-center space-x-1.5 shadow-xs"
              >
                {downloadedId === doc.id ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#d4af37]" />
                    <span>Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-[#d4af37]" />
                    <span>Download File</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </section>

    </div>
  );
};
