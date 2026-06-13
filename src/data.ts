import { Course, Topper, GalleryItem, Review, FAQItem } from './types';

export const COURSES: Course[] = [
  {
    id: 'school-tuition',
    title: 'School Tuition Programs',
    category: 'tuition',
    description: 'Comprehensive academic tutoring for Class 5 to 10. We strengthen core subjects through rigorous curriculum coverage and custom practice structures.',
    ageGroup: 'Classes 5th - 10th (GSEB / CBSE)',
    duration: 'Yearly Academic Session',
    keyPoints: [
      'Comprehensive coverage of Mathematics, Science & English',
      'Daily worksheets & systematic concept drillings',
      'Special focus on Board Exam batches (Class 10)',
      'Chapter-wise tests and comprehensive terminal exams'
    ],
    bannerBg: 'bg-radial-gradient'
  },
  {
    id: 'abacus-training',
    title: 'Abacus Genius Training',
    category: 'abacus',
    description: 'Advanced mental arithmetic, concentration boosting, and brain development training. Empowers youngsters to calculate faster than direct devices.',
    ageGroup: 'Ages 5 - 14 Years',
    duration: '8 Levels (3 months per level)',
    keyPoints: [
      'Visual, Auditory, and Tactile learning methods',
      'Boosts visual memory, spatial reasoning & logical focus',
      'Includes Speed Math, Mental Arithmetic & Speed Writing',
      'Provides certification and prepares for state and national olympiads'
    ],
    bannerBg: 'bg-radial-gradient'
  },
  {
    id: 'competitive-exam',
    title: 'Competitive Exam Prep',
    category: 'competitive',
    description: 'Targeted coaching for talent search examinations, olympiads, and school scholarship entries. Build key analytical logic early.',
    ageGroup: 'Classes 6th - 12th',
    duration: '6 to 12 Month Batches',
    keyPoints: [
      'Covers NTSE, IMO, NSO, and Gujarat Talent Exams',
      'Vast library of practice questions with direct tips & shortcuts',
      'Advanced Analytical Reasoning & Mental Ability modules',
      'Simulated national rank diagnostic mock examinations'
    ],
    bannerBg: 'bg-radial-gradient'
  },
  {
    id: 'mathematics-excellence',
    title: 'Mathematics Excellence Program',
    category: 'foundation',
    description: 'Elite specialized program designed to dismantle the fear of numbers. Focuses on underlying proofs, Vedic Math, and deep calculation speed.',
    ageGroup: 'Classes 6th - 10th',
    duration: 'Yearly Module',
    keyPoints: [
      'Bridges school board syllabus with high-tier competitive concepts',
      'Vedic Mathematics shortcuts for rapid calculations',
      'Emphasis on creative geometry, algebra proof construction',
      'Weekly problem-solving challenges and logical brain teasers'
    ],
    bannerBg: 'bg-radial-gradient'
  },
  {
    id: 'science-coaching',
    title: 'Core Science Coaching',
    category: 'tuition',
    description: 'Practical, visual, and experiment-supported Science coaching. Prepares students for senior physical sciences and medical/engineering foundations.',
    ageGroup: 'Classes 8th - 10th',
    duration: 'Academic Year',
    keyPoints: [
      'Experiential models & animated digital content',
      'Focus on Physics, Chemistry, and Biology essentials',
      'Regular interactive MCQ drills and subjective answer drafting practice',
      'Dedicated doubt clearing boards and concept mappings'
    ],
    bannerBg: 'bg-radial-gradient'
  },
  {
    id: 'foundation-courses',
    title: 'High School Foundation Courses',
    category: 'foundation',
    description: 'Pre-foundation course preparing high school students to comfortably step into higher engineering (JEE) & medical (NEET) pathways.',
    ageGroup: 'Classes 8th - 10th',
    duration: '2-Year Integrated Program',
    keyPoints: [
      'Advanced Mathematics and Physics chapters',
      'IIT-JEE & NEET aligned core conceptual fundamentals',
      'Problem-solving strategies and logical deduction coaching',
      'Direct interaction with premium educators who cracked elite exams'
    ],
    bannerBg: 'bg-radial-gradient'
  }
];

export const TOPPERS: Topper[] = [
  {
    id: '1',
    name: 'Aarav K. Patel',
    achievement: '98.6% General Board (GSEB)',
    subjectOrExams: 'Class 10 boards - Modasa Center Topper',
    description: 'Infinity provided structured daily test patterns that made the actual board layout feel like a simple routine exercise. The personalized feedback logs from my teachers helped me plug my minor calculation errors.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=400&auto=format&fit=crop',
    year: '2025'
  },
  {
    id: '2',
    name: 'Pooja R. Shah',
    achievement: 'National Abacus Olympiad - Rank 3',
    subjectOrExams: 'Level 8 Grandmaster Competition',
    description: 'Learning Abacus at Infinity from age 7 redefined how I focus. I can visualize math calculations in seconds! It boosted my performance in school exams and built absolute confidence on stage.',
    image: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?q=80&w=400&auto=format&fit=crop',
    year: '2025',
    rank: 'National Rank 3'
  },
  {
    id: '3',
    name: 'Devam S. Joshi',
    achievement: 'NTSE Scholar & IMO Rank 42',
    subjectOrExams: 'Competitive Foundation Batch',
    description: 'The foundation classes at Infinity are unmatched. They don’t just ask you to memorize formulas; they teach you how the formula was derived. This analytical depth is exactly what MCQ olympiads look for.',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop',
    year: '2024',
    rank: 'AIR 42'
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Speed Calculations Practice Room',
    category: 'abacus',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g2',
    title: 'Modern and Spacious Classrooms',
    category: 'classroom',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g3',
    title: 'Weekly Competitive Practice Testing',
    category: 'classroom',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g4',
    title: 'Abacus National Championship Winners',
    category: 'achievements',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g5',
    title: 'Guiding Parent-Teacher Progress Meetings',
    category: 'seminars',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g6',
    title: 'Inspirational STEM and Science Sessions',
    category: 'classroom',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=600&auto=format&fit=crop'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Hardik Patel',
    role: 'Parent',
    rating: 5,
    comment: 'Infinity Coaching has transformed how my daughter studies. Her calculation speed has skyrocketed after joining their Abacus program, and her school grades in Math have improved from B to A+. Excellent, supportive teachers in Modasa.',
    avatar: 'HP',
    date: '2 weeks ago'
  },
  {
    id: 'r2',
    name: 'Nisha Trivedi',
    role: 'Student',
    rating: 5,
    comment: 'The competitive prep courses are simply outstanding. Regular practice worksheets, systematic analysis, and constant motivation from faculties made me top my Class 10 board center in Modasa. Highly dynamic and trustworthy!',
    avatar: 'NT',
    date: '1 month ago'
  },
  {
    id: 'r3',
    name: 'Dr. Sanjay Vaghela',
    role: 'Parent',
    rating: 5,
    comment: 'The Parent portal and periodic tracking lists are premium features. As a working parent, receiving reliable alerts with direct feedback on attendance and weekly mock ranks on my dashboard is highly helpful. Keep it up!',
    avatar: 'SV',
    date: '3 weeks ago'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: 'How do I enroll my child in Infinity Coaching and Abacus?',
    answer: 'Enrolling is simple. You can fill out our Online Admission Inquiry form on this website, and our academic counselor will contact you within 24 hours. Alternatively, feel free to visit our campus at Balaji Complex on Malpur Road, Modasa, for a face-to-face consultation and diagnostic assessment.',
    category: 'admission'
  },
  {
    id: 'f2',
    question: 'What is the starting age for the Abacus Training program?',
    answer: 'Our Abacus Mental Arithmetic program is optimized for children between the ages of 5 and 14 years. This is the prime window of active brain development, making it highly effective for developing auditory, visual, and lifelong spatial calculation skills.',
    category: 'courses'
  },
  {
    id: 'f3',
    question: 'What are the batch timings for school on-going tuitions?',
    answer: 'We operate multiple flexible slots to align with standard morning and afternoon school times in Modasa. Batches run from 3:30 PM to 8:30 PM, Monday through Saturday. Each session lasts 1 to 1.5 hours depending on course level and grade.',
    category: 'timings'
  },
  {
    id: 'f4',
    question: 'How does the Student & Parent Portal work?',
    answer: 'Every enrolled student is allocated a unique Student/Parent ID. On our portal simulator, parents and students can access live digital logs — containing real-time attendance percentages, comprehensive weekly mock reports, active homework lists, and notifications published by the classroom teacher.',
    category: 'portal'
  },
  {
    id: 'f5',
    question: 'Are there scholarship structures based on academic performance?',
    answer: 'Yes! We reward academic excellence and dedication. High performers in our Diagnostic Entry test or board examinations are granted fee concessions of up to 50% under our "Infinity Stars Scholarship Initiative".',
    category: 'fees'
  }
];
