export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: 'Academics' | 'Spiritual' | 'Sports' | 'Admissions' | 'General';
  author: string;
  date: string;
  imageUrl: string;
  isFeatured?: boolean;
  readTime?: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'Spiritual' | 'Academic' | 'Sports' | 'Community' | 'Exam';
  description: string;
  isUpcoming: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus' | 'Academics' | 'Sports' | 'Chapel' | 'Events' | 'Hostels';
  imageUrl: string;
  caption: string;
  date?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  email: string;
  imageUrl: string;
  qualification: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: 'Admissions' | 'Academic' | 'Fees' | 'Rules' | 'Newsletter';
  fileSize: string;
  fileType: string;
  dateAdded: string;
  description: string;
}

export interface Department {
  id: string;
  name: string;
  headOfDept: string;
  iconName: string;
  description: string;
  subjects: string[];
  achievements: string[];
}

export interface AdmissionApplication {
  id: string;
  studentName: string;
  gender: 'Male' | 'Female';
  dateOfBirth: string;
  level: 'S.1' | 'S.2' | 'S.3' | 'S.4' | 'S.5' | 'S.6';
  combination?: string;
  previousSchool: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  residence: string;
  boardingType: 'Boarding' | 'Day';
  status: 'Pending' | 'Approved' | 'Reviewing';
  submittedAt: string;
}

export interface FeeStructureItem {
  classLevel: string;
  tuitionBoarding: number; // in UGX
  tuitionDay: number; // in UGX
  developmentFee: number;
  medicalFee: number;
  libraryFee: number;
  requirements: string[];
}

export interface SiteNotice {
  id: string;
  title: string;
  message: string;
  type: 'urgent' | 'info' | 'success';
  active: boolean;
}
