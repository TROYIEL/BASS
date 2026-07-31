/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { TopHeader } from './components/layout/TopHeader';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SearchModal } from './components/ui/SearchModal';
import { AiAssistant } from './components/ui/AiAssistant';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { StudentLifePage } from './pages/StudentLifePage';
import { GalleryPage } from './pages/GalleryPage';
import { NewsEventsPage } from './pages/NewsEventsPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPage';
import { AdminPage } from './pages/AdminPage';

import { getNotices, subscribeToCMS } from './lib/cmsStore';
import { SiteNotice } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [notices, setNotices] = useState<SiteNotice[]>(getNotices());

  useEffect(() => {
    // Subscribe to CMS changes so notices update in real time
    const unsubscribe = subscribeToCMS(() => {
      setNotices(getNotices());
    });
    return () => unsubscribe();
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeNotice = notices.find(n => n.active);

  return (
    <div className="min-h-screen bg-[#fdfcf8] text-[#1a1a1a] font-sans selection:bg-[#800000] selection:text-white flex flex-col justify-between">
      
      {/* Top Utility Header */}
      <div>
        <TopHeader notice={activeNotice} onNavigate={handleNavigate} />

        {/* Main Sticky Navbar */}
        <Navbar 
          currentPage={currentPage} 
          onNavigate={handleNavigate} 
          onOpenSearch={() => setSearchOpen(true)} 
        />

        {/* Main Content Render */}
        <main className="flex-1">
          {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
          {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
          {currentPage === 'academics' && <AcademicsPage onNavigate={handleNavigate} />}
          {currentPage === 'admissions' && <AdmissionsPage onNavigate={handleNavigate} />}
          {currentPage === 'student-life' && <StudentLifePage onNavigate={handleNavigate} />}
          {currentPage === 'gallery' && <GalleryPage />}
          {currentPage === 'news' && <NewsEventsPage />}
          {currentPage === 'downloads' && <DownloadsPage />}
          {currentPage === 'contact' && <ContactPage />}
          {currentPage === 'faq' && <FaqPage />}
          {currentPage === 'privacy-policy' && <LegalPage type="privacy" />}
          {currentPage === 'terms' && <LegalPage type="terms" />}
          {currentPage === 'admin' && <AdminPage />}
        </main>
      </div>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Global Modals & Floating AI Assistant */}
      <SearchModal 
        isOpen={searchOpen} 
        onClose={() => setSearchOpen(false)} 
        onNavigate={handleNavigate} 
      />

      <AiAssistant />

    </div>
  );
}
