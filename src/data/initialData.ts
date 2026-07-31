import { NewsItem, EventItem, GalleryItem, StaffMember, DownloadItem, Department, FeeStructureItem, SiteNotice } from '../types';

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Bugema Adventist SS Achieves 98.4% Division 1 & 2 Pass Rate in UNEB UCE Examinations',
    slug: 'uneb-uce-results-2025',
    excerpt: 'Our candidates have once again set a national benchmark of excellence in science and humanities subjects in the Uganda National Examinations Board assessments.',
    content: `Bugema Adventist Secondary School continues its proud tradition of academic leadership following the release of the UNEB Uganda Certificate of Education (UCE) examination results.

Over 98.4% of our candidate cohort secured Division 1 and Division 2 grades, with outstanding performances in Physics, Chemistry, Mathematics, Christian Religious Education (CRE), and Agriculture.

Speaking during the thanksgiving assembly, Principal Pastor David Sekitoleko commended the teaching staff for their tireless dedication and praised the students for balancing intense academic preparation with faithful spiritual devotions.

Special recognition goes to the top 10 candidates who scored maximum aggregate scores. Bugema SS remains committed to offering a holistic Christian education that nurtures head, heart, and hand.`,
    category: 'Academics',
    author: 'Academic Office',
    date: '2026-02-14',
    imageUrl: '/src/assets/images/school_science_lab_1785330304529.jpg',
    isFeatured: true,
    readTime: '4 min read'
  },
  {
    id: 'news-2',
    title: 'Annual Spiritual Emphasis Week & Sabbath Choral Festival Announced',
    slug: 'spiritual-emphasis-week-2026',
    excerpt: 'Join us for a transformational week of prayer, worship, and uplifting vocal performances by the Bugema Brass Band and SDA Youth Choirs.',
    content: `The Campus Ministries Department invites all students, parents, alumni, and community members to our mid-term Spiritual Emphasis Week starting next Sabbath.

This year's theme, "Standing on the Firm Foundation," will feature guest evangelist Dr. Samuel Mukasa. The week will culminate in a grand Choral Festival on Sabbath afternoon featuring over 12 Adventist school choirs from across East Africa.

Daily evening prayer sessions begin at 6:30 PM in the Main Chapel. All boarding students will participate in daily small group prayer circles in their respective hostel quarters.`,
    category: 'Spiritual',
    author: 'Chaplaincy Dept',
    date: '2026-03-02',
    imageUrl: '/src/assets/images/school_chapel_1785330330156.jpg',
    isFeatured: true,
    readTime: '3 min read'
  },
  {
    id: 'news-3',
    title: 'New Modern Robotics & ICT Innovation Hub Commissioned on Main Campus',
    slug: 'ict-robotics-hub-commissioned',
    excerpt: 'Equipped with high-speed fiber internet, 3D printers, and coding workstations, the new ICT facility will serve both O-Level and A-Level tech scholars.',
    content: `In line with Bugema's commitment to 21st-century technological literacy, the Board of Governors officially opened the new 120-seat Computer & Robotics Center.

The lab features dedicated workstations for computer studies, software development workshops, micro-electronics, and AI learning modules.

"Our goal is to prepare Bugema scholars not just for exams, but to become ethical innovators and problem solvers in Africa's growing tech ecosystem," noted Mr. Joseph Kateregga, Head of ICT Department.`,
    category: 'Academics',
    author: 'ICT Dept',
    date: '2026-03-18',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    isFeatured: false,
    readTime: '3 min read'
  },
  {
    id: 'news-4',
    title: 'Bugema Volleyball & Athletics Teams Sweep Regional Secondary Schools Trophy',
    slug: 'sports-trophy-victory',
    excerpt: 'Our senior boys volleyball team and track athletes delivered stellar performances at the Luweero District Inter-School Games.',
    content: `Bugema Adventist Secondary School sports teams celebrated a memorable double victory at the Luweero District Sports Gala held last weekend.

The senior volleyball team defeated competitors without dropping a single set, while our track-and-field athletes secured 14 gold medals across 100m, 400m, javelin, and long jump.

We extend warm congratulations to Sports Tutor Mr. Paul Nsamba and all student athletes for embodying discipline and sportsmanship.`,
    category: 'Sports',
    author: 'Sports Dept',
    date: '2026-04-05',
    imageUrl: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=80',
    isFeatured: false,
    readTime: '2 min read'
  }
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Term II Boarders Reporting & Orientation',
    date: '2026-08-10',
    time: '08:00 AM - 05:00 PM',
    location: 'Main Gate & Administration Block',
    category: 'Academic',
    description: 'All S.1 to S.6 boarding students are expected to report with full boarding gear, clearance slips, and bank deposit receipts.',
    isUpcoming: true
  },
  {
    id: 'evt-2',
    title: 'Sabbath Youth Camporee & Baptism Ceremony',
    date: '2026-08-22',
    time: '09:00 AM - 04:30 PM',
    location: 'School Chapel Grounds & Dam',
    category: 'Spiritual',
    description: 'A sacred Sabbath celebration featuring Pathfinder honors, baptismal service, and afternoon sacred music concert.',
    isUpcoming: true
  },
  {
    id: 'evt-3',
    title: 'Senior Four & Senior Six Mock UNEB Examinations',
    date: '2026-09-01',
    time: '08:00 AM Daily',
    location: 'Main Examination Halls A & B',
    category: 'Exam',
    description: 'Comprehensive national mock trial exams for candidate classes in preparation for final UNEB national papers.',
    isUpcoming: true
  },
  {
    id: 'evt-4',
    title: 'Annual Parents-Teachers Association (PTA) General Meeting',
    date: '2026-09-19',
    time: '10:00 AM - 02:00 PM',
    location: 'Main Auditorium',
    category: 'Community',
    description: 'General assembly for all parents and guardians to review school development projects, academic reports, and student welfare.',
    isUpcoming: true
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Main Administration Block & Serene Gardens',
    category: 'Campus',
    imageUrl: '/src/assets/images/school_campus_hero_1785330292872.jpg',
    caption: 'Our historic and picturesque main campus environment providing a quiet atmosphere for learning.'
  },
  {
    id: 'gal-2',
    title: 'Advanced Chemistry & Physics Practical Session',
    category: 'Academics',
    imageUrl: '/src/assets/images/school_science_lab_1785330304529.jpg',
    caption: 'Students conducting experimental titrations and mechanics exercises in our ultra-modern laboratories.'
  },
  {
    id: 'gal-3',
    title: 'Sabbath Morning Worship at Bugema Main Chapel',
    category: 'Chapel',
    imageUrl: '/src/assets/images/school_chapel_1785330330156.jpg',
    caption: 'Over 1,200 students gathering for divine service and spiritual reflection on the Sabbath morning.'
  },
  {
    id: 'gal-4',
    title: 'Inter-House Volleyball Tournament Finals',
    category: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=1200&q=80',
    caption: 'Lively athletic competition fostering teamwork and physical fitness across all four school houses.'
  },
  {
    id: 'gal-5',
    title: 'Modern Student Boarding Quarters & Hostels',
    category: 'Hostels',
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80',
    caption: 'Clean, secure, and spacious residential dormitories equipped with study desks and hot water showers.'
  },
  {
    id: 'gal-6',
    title: 'Brass Band & Pathfinder Drill Display',
    category: 'Events',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    caption: 'The Bugema Brass Band performing during national Independence Day and school anniversary parades.'
  }
];

export const INITIAL_STAFF: StaffMember[] = [
  {
    id: 'staff-1',
    name: 'Pastor David Sekitoleko',
    role: 'Principal & Head of School',
    department: 'Administration',
    bio: 'Pastor Sekitoleko holds a Master of Arts in Educational Leadership and over 20 years of experience in Adventist educational administration across East Africa.',
    email: 'principal@bugema-adventist.ac.ug',
    imageUrl: '/src/assets/images/principal_portrait_1785330316468.jpg',
    qualification: 'M.A. Educational Leadership (University of Eastern Africa, Baraton), B.A. Theology'
  },
  {
    id: 'staff-2',
    name: 'Mrs. Grace Nabawanuka',
    role: 'Deputy Principal (Academics)',
    department: 'Academic Office',
    bio: 'Oversees curriculum implementation, teacher development, and national UNEB examination coordination.',
    email: 'academics@bugema-adventist.ac.ug',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    qualification: 'M.Ed Curriculum Studies (Makerere University), B.Sc Education'
  },
  {
    id: 'staff-3',
    name: 'Pr. Emmanuel Mukalazi',
    role: 'School Chaplain & Campus Ministries Director',
    department: 'Chaplaincy',
    bio: 'Leads spiritual guidance, counseling services, baptism classes, and weekly chapel programs for boarders and day scholars.',
    email: 'chaplain@bugema-adventist.ac.ug',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    qualification: 'B.A. Theology & Pastoral Ministry (Bugema University)'
  },
  {
    id: 'staff-4',
    name: 'Mr. Joseph Kateregga',
    role: 'Head of Department (Sciences & ICT)',
    department: 'Sciences & Technology',
    bio: 'Passionate physics teacher and robotics club patron committed to STEM excellence and computer literacy.',
    email: 'j.kateregga@bugema-adventist.ac.ug',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    qualification: 'B.Sc Physics & Mathematics (Kyambogo University)'
  }
];

export const INITIAL_DOWNLOADS: DownloadItem[] = [
  {
    id: 'dl-1',
    title: 'Bugema Adventist SS Prospectus & Information Pack 2026',
    category: 'Admissions',
    fileSize: '3.4 MB',
    fileType: 'PDF',
    dateAdded: '2026-01-10',
    description: 'Comprehensive guide detailing admission criteria, code of conduct, academic calendar, and facility tours.'
  },
  {
    id: 'dl-2',
    title: 'Official Term II Fees Structure & Banking Details',
    category: 'Fees',
    fileSize: '1.2 MB',
    fileType: 'PDF',
    dateAdded: '2026-04-01',
    description: 'Itemized breakdown of tuition, boarding, development, and medical fees with bank account numbers.'
  },
  {
    id: 'dl-3',
    title: 'S.1 & S.5 Joining Instructions & Requirements Checklist',
    category: 'Admissions',
    fileSize: '850 KB',
    fileType: 'PDF',
    dateAdded: '2026-02-15',
    description: 'Mandatory uniform lists, hostel mattress/bedding specifications, health forms, and personal items permitted.'
  },
  {
    id: 'dl-4',
    title: 'A-Level Subject Combinations & UNEB Entry Guide',
    category: 'Academic',
    fileSize: '1.8 MB',
    fileType: 'PDF',
    dateAdded: '2026-01-20',
    description: 'Detailed combinations guide for Science, Arts, Vocational, and Economics paths for UACE candidates.'
  }
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'dept-sci',
    name: 'Sciences & Mathematics',
    headOfDept: 'Mr. Joseph Kateregga',
    iconName: 'Atom',
    description: 'Covers Physics, Chemistry, Biology, Agriculture, and Mathematics with hands-on lab experiments and research projects.',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'Sub-Math', 'Agriculture'],
    achievements: ['Regional Science Fair Winners 2025', '95% Division 1 in UNEB Physics']
  },
  {
    id: 'dept-hum',
    name: 'Humanities & Social Sciences',
    headOfDept: 'Mr. Samuel Opio',
    iconName: 'Globe',
    description: 'Fosters critical thinking, historical perspective, and civic engagement through Geography, History, and Economics.',
    subjects: ['Geography', 'History & Political Education', 'Economics', 'Entrepreneurship Education'],
    achievements: ['National Secondary Schools Debate Finalists', 'Model UN Delegates']
  },
  {
    id: 'dept-rel',
    name: 'Religious & Christian Studies',
    headOfDept: 'Pr. Emmanuel Mukalazi',
    iconName: 'BookOpen',
    description: 'Centers on Biblical truths, ethics, Christian Religious Education (CRE), and character development.',
    subjects: ['Christian Religious Education (CRE)', 'Bible Doctrine', 'SDA Church History'],
    achievements: ['100% Pass rate in CRE over 5 consecutive years']
  },
  {
    id: 'dept-lang',
    name: 'Languages & Literature',
    headOfDept: 'Mrs. Sarah Nakazi',
    iconName: 'Languages',
    description: 'Refines oral and written communication skills in English, Kiswahili, Literature in English, and French.',
    subjects: ['English Language', 'Literature in English', 'Kiswahili', 'French'],
    achievements: ['Published student creative writing anthology', 'East Africa Kiswahili Essay Award']
  },
  {
    id: 'dept-tech',
    name: 'Computer Studies & Technical Arts',
    headOfDept: 'Eng. Isaac Tumusiime',
    iconName: 'Cpu',
    description: 'Equips scholars with modern ICT, digital design, computer studies, fine art, and home economics skills.',
    subjects: ['Computer Studies / ICT', 'Sub-ICT', 'Fine Art', 'Home Economics & Nutrition'],
    achievements: ['Built solar-powered weather monitoring station on campus']
  }
];

export const FEE_STRUCTURE: FeeStructureItem[] = [
  {
    classLevel: 'Senior 1 - Senior 3 (O-Level)',
    tuitionBoarding: 1650000,
    tuitionDay: 850000,
    developmentFee: 150000,
    medicalFee: 80000,
    libraryFee: 50000,
    requirements: ['4 reams of paper', 'Cleaning materials', '3 passport photos', 'School uniform set']
  },
  {
    classLevel: 'Senior 4 (UCE Candidate)',
    tuitionBoarding: 1850000,
    tuitionDay: 980000,
    developmentFee: 150000,
    medicalFee: 80000,
    libraryFee: 60000,
    requirements: ['UNEB Registration fee', '4 reams of paper', 'Scientific calculator', 'Lab coat']
  },
  {
    classLevel: 'Senior 5 (A-Level Arts & Sciences)',
    tuitionBoarding: 1950000,
    tuitionDay: 1050000,
    developmentFee: 200000,
    medicalFee: 90000,
    libraryFee: 70000,
    requirements: ['A-Level textbooks', 'Graph books', '4 reams of paper', 'A-Level blazer']
  },
  {
    classLevel: 'Senior 6 (UACE Candidate)',
    tuitionBoarding: 2100000,
    tuitionDay: 1150000,
    developmentFee: 200000,
    medicalFee: 90000,
    libraryFee: 70000,
    requirements: ['UNEB UACE Registration', 'Mock Exam Fee', '4 reams of paper']
  }
];

export const INITIAL_NOTICES: SiteNotice[] = [
  {
    id: 'notice-1',
    title: 'Admissions Open for 2026/2027 Academic Year',
    message: 'Applications for S.1, S.2, S.3, and S.5 intakes are currently ongoing. Apply online today or visit the campus administration office.',
    type: 'info',
    active: true
  }
];
