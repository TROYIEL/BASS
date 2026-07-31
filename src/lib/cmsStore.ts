import { NewsItem, EventItem, GalleryItem, StaffMember, DownloadItem, AdmissionApplication, SiteNotice } from '../types';
import { INITIAL_NEWS, INITIAL_EVENTS, INITIAL_GALLERY, INITIAL_STAFF, INITIAL_DOWNLOADS, INITIAL_NOTICES } from '../data/initialData';

const STORAGE_KEYS = {
  NEWS: 'bugema_ss_news',
  EVENTS: 'bugema_ss_events',
  GALLERY: 'bugema_ss_gallery',
  STAFF: 'bugema_ss_staff',
  DOWNLOADS: 'bugema_ss_downloads',
  NOTICES: 'bugema_ss_notices',
  APPLICATIONS: 'bugema_ss_applications',
  STATS: 'bugema_ss_stats',
};

// Custom event to trigger real-time updates across React components
const CMS_UPDATE_EVENT = 'bugema_cms_updated';

export function getNews(): NewsItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.NEWS);
    return data ? JSON.parse(data) : INITIAL_NEWS;
  } catch {
    return INITIAL_NEWS;
  }
}

export function saveNews(news: NewsItem[]): void {
  localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(news));
  window.dispatchEvent(new Event(CMS_UPDATE_EVENT));
}

export function getEvents(): EventItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.EVENTS);
    return data ? JSON.parse(data) : INITIAL_EVENTS;
  } catch {
    return INITIAL_EVENTS;
  }
}

export function saveEvents(events: EventItem[]): void {
  localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  window.dispatchEvent(new Event(CMS_UPDATE_EVENT));
}

export function getGallery(): GalleryItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.GALLERY);
    return data ? JSON.parse(data) : INITIAL_GALLERY;
  } catch {
    return INITIAL_GALLERY;
  }
}

export function saveGallery(gallery: GalleryItem[]): void {
  localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(gallery));
  window.dispatchEvent(new Event(CMS_UPDATE_EVENT));
}

export function getStaff(): StaffMember[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.STAFF);
    return data ? JSON.parse(data) : INITIAL_STAFF;
  } catch {
    return INITIAL_STAFF;
  }
}

export function saveStaff(staff: StaffMember[]): void {
  localStorage.setItem(STORAGE_KEYS.STAFF, JSON.stringify(staff));
  window.dispatchEvent(new Event(CMS_UPDATE_EVENT));
}

export function getDownloads(): DownloadItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.DOWNLOADS);
    return data ? JSON.parse(data) : INITIAL_DOWNLOADS;
  } catch {
    return INITIAL_DOWNLOADS;
  }
}

export function saveDownloads(downloads: DownloadItem[]): void {
  localStorage.setItem(STORAGE_KEYS.DOWNLOADS, JSON.stringify(downloads));
  window.dispatchEvent(new Event(CMS_UPDATE_EVENT));
}

export function getNotices(): SiteNotice[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.NOTICES);
    return data ? JSON.parse(data) : INITIAL_NOTICES;
  } catch {
    return INITIAL_NOTICES;
  }
}

export function saveNotices(notices: SiteNotice[]): void {
  localStorage.setItem(STORAGE_KEYS.NOTICES, JSON.stringify(notices));
  window.dispatchEvent(new Event(CMS_UPDATE_EVENT));
}

export function getApplications(): AdmissionApplication[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
    return data ? JSON.parse(data) : [
      {
        id: 'app-101',
        studentName: 'Joel Mukasa',
        gender: 'Male',
        dateOfBirth: '2010-05-12',
        level: 'S.1',
        previousSchool: 'Bugema Primary Boarding School',
        parentName: 'Dr. Arthur Mukasa',
        parentPhone: '+256 772 123456',
        parentEmail: 'amukasa@gmail.com',
        residence: 'Kampala, Central Region',
        boardingType: 'Boarding',
        status: 'Approved',
        submittedAt: '2026-03-01'
      }
    ];
  } catch {
    return [];
  }
}

export function saveApplication(app: Omit<AdmissionApplication, 'id' | 'status' | 'submittedAt'>): AdmissionApplication {
  const current = getApplications();
  const newApp: AdmissionApplication = {
    ...app,
    id: 'app-' + Date.now().toString().slice(-6),
    status: 'Pending',
    submittedAt: new Date().toISOString().split('T')[0]
  };
  const updated = [newApp, ...current];
  localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(updated));
  window.dispatchEvent(new Event(CMS_UPDATE_EVENT));
  return newApp;
}

export function updateApplicationStatus(id: string, status: 'Pending' | 'Approved' | 'Reviewing'): void {
  const current = getApplications();
  const updated = current.map(a => a.id === id ? { ...a, status } : a);
  localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(updated));
  window.dispatchEvent(new Event(CMS_UPDATE_EVENT));
}

export function resetToDefaults(): void {
  localStorage.removeItem(STORAGE_KEYS.NEWS);
  localStorage.removeItem(STORAGE_KEYS.EVENTS);
  localStorage.removeItem(STORAGE_KEYS.GALLERY);
  localStorage.removeItem(STORAGE_KEYS.STAFF);
  localStorage.removeItem(STORAGE_KEYS.DOWNLOADS);
  localStorage.removeItem(STORAGE_KEYS.NOTICES);
  localStorage.removeItem(STORAGE_KEYS.APPLICATIONS);
  window.dispatchEvent(new Event(CMS_UPDATE_EVENT));
}

export function subscribeToCMS(callback: () => void): () => void {
  window.addEventListener(CMS_UPDATE_EVENT, callback);
  return () => window.removeEventListener(CMS_UPDATE_EVENT, callback);
}
