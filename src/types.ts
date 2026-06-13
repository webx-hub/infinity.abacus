export interface Course {
  id: string;
  title: string;
  category: 'tuition' | 'competitive' | 'abacus' | 'foundation';
  description: string;
  ageGroup?: string;
  duration?: string;
  keyPoints: string[];
  bannerBg: string;
}

export interface Topper {
  id: string;
  name: string;
  achievement: string; // e.g., "98.4% GSHSEB" or "State Abacus Champion"
  subjectOrExams: string; // e.g., "Class 10 Board", "Abacus Level 8"
  description: string;
  image: string; // generated placeholders
  year: string;
  rank?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'classroom' | 'abacus' | 'achievements' | 'seminars';
  image: string;
}

export interface Review {
  id: string;
  name: string;
  role: 'Parent' | 'Student' | 'Alumni';
  rating: number; // 4.9 or 5
  comment: string;
  avatar: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'admission' | 'courses' | 'timings' | 'fees' | 'portal';
}

export interface InquiryForm {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  grade: string;
  courseInterested: string;
  comments: string;
}
