import React, { useState } from 'react';
import { 
  User, 
  Users, 
  Briefcase, 
  Calendar, 
  TrendingUp, 
  ClipboardList, 
  Bell, 
  BookOpen, 
  Plus, 
  CheckCircle2, 
  MessageSquare, 
  Clock, 
  ArrowRight, 
  Lock, 
  Award, 
  FileText, 
  Check,
  Smartphone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Interfaces for our portal simulators
interface PortalNotice {
  id: string;
  title: string;
  sender: string;
  date: string;
  important: boolean;
  content: string;
}

interface MockStudentGrade {
  subject: string;
  marks: number;
  max: number;
  testDate: string;
}

export default function Portal() {
  const [activeRole, setActiveRole] = useState<'student' | 'parent' | 'faculty'>('student');
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(true); // Auto unlock for demo ease, with option to lock
  
  // Simulated State to make the portal active and dynamic!
  const [notices, setNotices] = useState<PortalNotice[]>([
    {
      id: 'n1',
      title: 'Periodic Term Assessment Schedule',
      sender: 'Administrator Office',
      date: 'Today',
      important: true,
      content: 'The school tuition second periodic test is scheduled from June 18th. Formative syllabus guidelines are posted in the locker library.'
    },
    {
      id: 'n2',
      title: 'National Abacus Competition Selection Drills',
      sender: 'H.O. Abacus Department',
      date: 'Yesterday',
      important: false,
      content: 'Selection rounds for the upcoming State Championship starts this Sunday morning at 9:00 AM. Attendance is mandatory for Levels 4-8.'
    }
  ]);

  // Homework simulation
  const [homeworkList, setHomeworkList] = useState([
    { id: 'h1', title: 'Mathematics: Solve Quadratic Eq Exercises 4.1 to 4.3', deadline: 'Tomorrow', completed: false },
    { id: 'h2', title: 'Science: Complete physics lab diagram on refraction indices', deadline: 'June 15th', completed: true },
    { id: 'h3', title: 'Abacus: Level 5 double register speed visual exercises (Module B)', deadline: 'June 17th', completed: false }
  ]);

  // Performance simulation
  const [grades, setGrades] = useState<MockStudentGrade[]>([
    { subject: 'Mathematics (Calculus Test)', marks: 94, max: 100, testDate: 'June 05, 2026' },
    { subject: 'Science (Physics Chapter 2)', marks: 88, max: 100, testDate: 'June 02, 2026' },
    { subject: 'English Grammar (Mock)', marks: 45, max: 50, testDate: 'May 28, 2026' }
  ]);

  // Faculty form inputs
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeContent, setNewNoticeContent] = useState('');
  const [selectedStudentGrade, setSelectedStudentGrade] = useState('Mansi Patel');
  const [newSubjectName, setNewSubjectName] = useState('Vedic Mathematics');
  const [newScore, setNewScore] = useState(90);
  
  // Parent Chat simulation
  const [parentMessage, setParentMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { sender: 'Parent', text: 'Hello, I wanted to ask about Devam\'s performance in the last Math test.' },
    { sender: 'Admin', text: 'Hello! Devam scored an exceptional 94%. His speed is fast. We recommend keeping up current homework drills.' }
  ]);

  const toggleHomework = (id: string) => {
    setHomeworkList(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle || !newNoticeContent) return;
    const item: PortalNotice = {
      id: 'notice-' + Date.now(),
      title: newNoticeTitle,
      sender: 'Faculty Desk (You)',
      date: 'Just Now',
      important: true,
      content: newNoticeContent
    };
    setNotices([item, ...notices]);
    setNewNoticeTitle('');
    setNewNoticeContent('');
    alert('Notice published successfully! Switch Roles to Student or Parent to see it live!');
  };

  const handleAddPerformance = (e: React.FormEvent) => {
    e.preventDefault();
    const item: MockStudentGrade = {
      subject: newSubjectName,
      marks: Number(newScore),
      max: 100,
      testDate: 'Today'
    };
    setGrades([item, ...grades]);
    alert(`Successfully entered Grade of ${newScore}/100 in ${newSubjectName}! Select Student role to view update.`);
  };

  const handleSendParentMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentMessage.trim()) return;
    setChatHistory(prev => [
      ...prev,
      { sender: 'Parent', text: parentMessage },
      { sender: 'Admin', text: 'Thank you for your message! Our academic coordinator has logged this and will respond shortly on phone.' }
    ]);
    setParentMessage('');
  };

  return (
    <section id="portal" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-light opacity-30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-100 opacity-40 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100 shadow-sm inline-block">
            Infinity Digital Hub
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mt-4 tracking-tight">
            Comprehensive Parent & Student Portal
          </h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 mt-4 text-base md:text-lg leading-relaxed">
            Experience our customized school and abacus progress tracker. Toggle the roles below to test-drive how students, parents, and teachers coordinate effortlessly at Infinity Modasa.
          </p>
        </div>

        {/* Outer Dashboard Deck */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden" id="portal-dashboard">
          {/* Dashboard Header Bar */}
          <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-amber-500 p-3 rounded-2xl shadow-lg">
                <Smartphone className="w-6 h-6 text-slate-950 shrink-0" />
              </div>
              <div>
                <h3 className="text-xl font-display font-black text-white">Infinity IMS Portal</h3>
                <p className="text-xs text-blue-200 font-mono">Status: Connected | Session ID: INF-2026-X</p>
              </div>
            </div>

            {/* Quick Switch Switcher */}
            <div className="flex flex-wrap gap-1 bg-slate-950/40 p-1.5 rounded-full border border-slate-800/40">
              <button
                onClick={() => setActiveRole('student')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  activeRole === 'student' 
                    ? 'bg-amber-500 text-slate-950 shadow-md' 
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
                id="portal-btn-student"
              >
                <User className="w-4 h-4" />
                Student
              </button>
              <button
                onClick={() => setActiveRole('parent')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  activeRole === 'parent' 
                    ? 'bg-amber-500 text-slate-950 shadow-md' 
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
                id="portal-btn-parent"
              >
                <Users className="w-4 h-4" />
                Parent
              </button>
              <button
                onClick={() => setActiveRole('faculty')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  activeRole === 'faculty' 
                    ? 'bg-amber-500 text-slate-950 shadow-md' 
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
                id="portal-btn-faculty"
              >
                <Briefcase className="w-4 h-4" />
                Faculty
              </button>
            </div>
          </div>

          {/* Interactive Core */}
          <div className="p-6 md:p-8 min-h-[500px]">
            <AnimatePresence mode="wait">
              {/* STUDENT VIEW */}
              {activeRole === 'student' && (
                <motion.div
                  key="student-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                  {/* Left panel: Profile info & attendance tracking */}
                  <div className="space-y-6">
                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 bg-gold rounded-full flex items-center justify-center font-display font-bold text-white text-lg shadow-md">
                          MP
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-primary">Mansi Patel</h4>
                          <p className="text-sm text-gray-500">Student ID: INF-STU-8823</p>
                          <span className="inline-block mt-1 bg-secondary text-gold-light text-xs font-semibold px-2 py-0.5 rounded">
                            Class 10 CBSE Math
                          </span>
                        </div>
                      </div>
                      
                      <div className="border-t border-slate-200/80 pt-4 mt-4 space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Abacus Level:</span>
                          <span className="font-bold text-primary">Level 6 (Visual Focus)</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Rank Percentile:</span>
                          <span className="font-bold text-accent-blue">96.8% (Batch Mock)</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Next Scheduled Class:</span>
                          <span className="font-bold text-primary">Today at 4:30 PM</span>
                        </div>
                      </div>
                    </div>

                    {/* Attendance Circular Progress representation */}
                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 text-center">
                      <h4 className="font-bold text-primary mb-4 text-left flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-gold" />
                        Attendance Statistics
                      </h4>
                      <div className="relative inline-flex items-center justify-center mb-2">
                        <svg className="w-32 h-32 transform -rotate-90">
                          <circle cx="64" cy="64" r="50" className="stroke-slate-200 fill-none" strokeWidth="10" />
                          <circle 
                            cx="64" 
                            cy="64" 
                            r="50" 
                            className="stroke-gold fill-none" 
                            strokeWidth="10" 
                            strokeDasharray="314" 
                            strokeDashoffset="18" // roughly 94%
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute text-center">
                          <span className="text-2xl font-extrabold text-primary">94%</span>
                          <p className="text-[10px] uppercase text-gray-500 tracking-wider">Present</p>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 max-w-sm mx-auto">
                        Total lectures: 36 | Attended: 34 | Absent: 2
                      </p>
                      <span className="inline-flex mt-2 items-center gap-1 text-xs text-green-600 font-bold bg-green-50 px-2 py-1 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" /> High Attendance Criteria Met
                      </span>
                    </div>
                  </div>

                  {/* Middle representation: Live Performance Analysis Result Management */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                      <h4 className="font-bold text-primary mb-4 flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Award className="w-5 h-5 text-gold" />
                          Report Card & Test Schedules
                        </span>
                        <span className="text-xs uppercase text-slate-500">Updated: Today</span>
                      </h4>
                      
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-600">
                          <thead>
                            <tr className="border-b border-slate-200 text-primary font-bold">
                              <th className="pb-3">Subject / Module Exam</th>
                              <th className="pb-3 text-center">Marks Obtained</th>
                              <th className="pb-3">Status</th>
                              <th className="pb-3 text-right">Date Reviewed</th>
                            </tr>
                          </thead>
                          <tbody>
                            {grades.map((g, i) => (
                              <tr key={i} className="border-b border-slate-200/50 hover:bg-slate-100/50 transition">
                                <td className="py-3 font-semibold text-primary">{g.subject}</td>
                                <td className="py-3 text-center">
                                  <span className="font-mono font-bold text-slate-800 bg-white border border-slate-200 px-2 py-1 rounded">
                                    {g.marks} <span className="text-gray-400">/ {g.max}</span>
                                  </span>
                                </td>
                                <td className="py-3">
                                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                    (g.marks/g.max) >= 0.9 
                                      ? 'bg-green-100 text-green-800' 
                                      : 'bg-indigo-100 text-indigo-800'
                                  }`}>
                                    {(g.marks/g.max) >= 0.9 ? 'Outstanding' : 'Achieved'}
                                  </span>
                                </td>
                                <td className="py-3 text-right text-gray-500">{g.testDate}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Interactive Homework list and notices */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Interactive Homework Items */}
                      <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                        <h4 className="font-bold text-primary mb-3 flex items-center gap-2">
                          <ClipboardList className="w-5 h-5 text-gold" />
                          Weekly Homework Updates
                        </h4>
                        <p className="text-xs text-gray-400 mb-4">Click check to toggle status simulator</p>
                        
                        <div className="space-y-3">
                          {homeworkList.map((hw) => (
                            <div 
                              key={hw.id} 
                              onClick={() => toggleHomework(hw.id)}
                              className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition ${
                                hw.completed 
                                  ? 'bg-green-50/50 border-green-200 text-gray-500' 
                                  : 'bg-white border-slate-200 hover:border-gold shadow-sm'
                              }`}
                            >
                              <div className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition ${
                                hw.completed ? 'bg-green-600 border-green-600 text-white' : 'border-slate-300 bg-white'
                              }`}>
                                {hw.completed && <Check className="w-3 h-3 stroke-[3]" />}
                              </div>
                              <div className="flex-1">
                                <h5 className={`text-xs font-semibold ${hw.completed ? 'line-through text-gray-400' : 'text-slate-800'}`}>
                                  {hw.title}
                                </h5>
                                <span className="inline-flex items-center gap-1 text-[10px] text-gray-500 mt-1 font-semibold">
                                  <Clock className="w-3 h-3" /> Due: {hw.deadline}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Urgent Notices Feed */}
                      <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                        <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                          <Bell className="w-5 h-5 text-gold" />
                          Notice & Announcements
                        </h4>
                        
                        <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
                          {notices.map((n) => (
                            <div key={n.id} className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm relative overflow-hidden">
                              {n.important && (
                                <div className="absolute top-0 right-0 bg-red-500 text-white text-[9px] uppercase px-1.5 font-bold tracking-wider rounded-bl">
                                  URGENT
                                </div>
                              )}
                              <h5 className="font-bold text-xs text-primary leading-tight mt-1">{n.title}</h5>
                              <p className="text-[11px] text-gray-600 mt-1 line-clamp-2">{n.content}</p>
                              <div className="flex justify-between text-[9px] text-gray-500 mt-2 font-mono">
                                <span>From: {n.sender}</span>
                                <span>{n.date}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PARENT VIEW */}
              {activeRole === 'parent' && (
                <motion.div
                  key="parent-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                  {/* Left Column: Kid selection, Counselor Contact Simulation */}
                  <div className="space-y-6">
                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Logged in as Parent</span>
                      <h4 className="font-bold text-primary text-lg">Rajeshbhai Patel</h4>
                      <p className="text-xs text-gray-500">Contact: +91 9898X XXX45</p>

                      <div className="mt-4 pt-4 border-t border-slate-200/80">
                        <label className="text-xs text-gray-500 block mb-1">Select Child profile tracker:</label>
                        <select className="w-full text-sm rounded-lg border border-slate-200 bg-white px-3 py-2 font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold">
                          <option>Mansi Patel (Class 10 GST / Abacus Lvl 6)</option>
                          <option>Kunal Patel (Class 7 foundation CBSE)</option>
                        </select>
                      </div>
                    </div>

                    {/* Progress tracking analytical summary */}
                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                      <h4 className="font-bold text-primary mb-3 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-gold" />
                        Academic Performance Appraisal
                      </h4>
                      <div className="space-y-4 text-xs">
                        <div className="bg-white p-3 rounded-lg border border-slate-150">
                          <p className="text-gray-500 leading-relaxed font-sans italic">
                            &ldquo;Mansi has shown exceptional logic in spatial abacus drills. Science and Chemistry scores are steady, but geometry board layouts require consistent proof drills.&rdquo;
                          </p>
                          <span className="block mt-2 font-semibold text-right text-primary text-[10px]">— Academic Director, Infinity Modasa</span>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-[11px]">
                            <span className="text-gray-600">Calculus & Math Core</span>
                            <span className="bg-green-100 text-green-800 px-1.5 py-0.5 rounded font-bold">94% (High)</span>
                          </div>
                          <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-green-500 h-full rounded-full" style={{ width: '94%' }} />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-[11px]">
                            <span className="text-gray-600">Refraction & Basic Physics</span>
                            <span className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded font-bold">88% (Steady)</span>
                          </div>
                          <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-blue-500 h-full rounded-full" style={{ width: '88%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Middle representation: Digital Fee Ledger, Counselor Chat panel */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Attendance ledger log of present/absent */}
                      <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                        <h4 className="font-bold text-primary mb-3 flex items-center gap-2">
                          <Calendar className="w-5 h-5 text-gold" />
                          Attendance Tracker Calendar
                        </h4>
                        
                        <div className="grid grid-cols-7 gap-1.5 text-center mt-3 text-[10px]">
                          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                            <div key={i} className="font-bold text-slate-800 bg-slate-200 py-1 rounded">{d}</div>
                          ))}
                          {Array.from({ length: 30 }).map((_, idx) => {
                            const isPresent = idx % 8 !== 2; // custom fake presence matrix
                            const day = idx + 1;
                            return (
                              <div 
                                key={idx} 
                                className={`py-1.5 rounded font-semibold transition ${
                                  isPresent 
                                    ? 'bg-green-100 text-green-800 border border-green-200/50' 
                                    : 'bg-red-100 text-red-800 border border-red-200'
                                }`}
                                title={isPresent ? "Present" : "Absent - Notification Logged"}
                              >
                                {day}
                              </div>
                            );
                          })}
                        </div>
                        <div className="mt-4 flex gap-4 text-[10px] justify-center">
                          <span className="flex items-center gap-1 font-semibold text-green-700">
                            <span className="inline-block w-2.5 h-2.5 bg-green-200 border border-green-300 rounded" /> Present
                          </span>
                          <span className="flex items-center gap-1 font-semibold text-red-700">
                            <span className="inline-block w-2.5 h-2.5 bg-red-200 border border-red-300 rounded" /> Absent (Excused)
                          </span>
                        </div>
                      </div>

                      {/* Parent Fee Receipt Ledger */}
                      <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-primary mb-3 flex items-center gap-2">
                            <FileText className="w-5 h-5 text-gold" />
                            Fee Status & Receipts
                          </h4>
                          
                          <div className="bg-white p-4 rounded-xl border border-slate-150 inline-block w-full">
                            <div className="flex justify-between items-center text-xs pb-2 border-b border-dashed border-slate-200">
                              <span className="text-gray-500">Invoice ID:</span>
                              <span className="font-mono font-bold text-slate-800">#INF-FEE-2544</span>
                            </div>
                            <div className="flex justify-between items-center text-xs py-2">
                              <span className="text-gray-500">Course & Term:</span>
                              <span className="font-semibold text-slate-800">Math Excellence Q2</span>
                            </div>
                            <div className="flex justify-between items-center text-xs py-2 bg-slate-50 px-2 rounded">
                              <span className="text-gray-500 font-bold">Total Fees Paid:</span>
                              <span className="font-bold text-green-700 font-mono">₹14,500 (Full Clear)</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 bg-green-50/80 border border-green-200 p-3 rounded-lg text-xs flex items-center gap-2 text-green-800 font-semibold shadow-inner">
                          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                          <span>All quarterly tuition dues are paid. Thank you!</span>
                        </div>
                      </div>
                    </div>

                    {/* Counselor chat and request tracker */}
                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                      <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-gold" />
                        Direct Helpline to Faculty Desk
                      </h4>
                      
                      <div className="bg-white rounded-lg p-4 border border-slate-200 max-h-[160px] overflow-y-auto mb-3 space-y-3">
                        {chatHistory.map((msg, i) => (
                          <div key={i} className={`flex flex-col ${msg.sender === 'Parent' ? 'items-end' : 'items-start'}`}>
                            <span className="text-[9px] uppercase font-bold text-slate-400 mb-0.5">{msg.sender}</span>
                            <span className={`inline-block px-3 py-1.5 rounded-lg text-xs leading-relaxed max-w-[80%] ${
                              msg.sender === 'Parent' 
                                ? 'bg-primary text-white rounded-tr-none' 
                                : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'
                            }`}>
                              {msg.text}
                            </span>
                          </div>
                        ))}
                      </div>

                      <form onSubmit={handleSendParentMsg} className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Type quick concern or questions here..."
                          value={parentMessage}
                          onChange={(e) => setParentMessage(e.target.value)}
                          className="flex-1 bg-white border border-slate-200 rounded-lg text-xs px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold"
                        />
                        <button 
                          type="submit" 
                          className="bg-primary hover:bg-secondary text-gold-light text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1 transition"
                        >
                          Send Inquiry
                        </button>
                      </form>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* FACULTY PORTAL CONTROL PANEL */}
              {activeRole === 'faculty' && (
                <motion.div
                  key="faculty-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                  {/* Left panel: Admin authorization token mock info & attendance list controller */}
                  <div className="space-y-6">
                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Faculty Account Authorized</span>
                      <h4 className="font-bold text-primary text-lg">Mrs. Shradha Patel</h4>
                      <p className="text-xs text-gray-500">Senior Math & Abacus Mentor</p>
                      <span className="inline-block mt-2 bg-gradient-to-r from-gold/20 to-gold/30 text-gold-dark border border-gold/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        ★ Super Faculty ID: F-MOD-994
                      </span>
                    </div>

                    {/* Mark Student attendance batch simulator */}
                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                      <h4 className="font-bold text-primary mb-3 flex items-center gap-2">
                        <Users className="w-5 h-5 text-gold" />
                        Quick Class Attendance
                      </h4>
                      <p className="text-xs text-gray-500 mb-3 leading-relaxed">Toggle present/absent for Class 10 Math batch this evening:</p>
                      
                      <div className="space-y-2.5 text-xs">
                        <div className="flex justify-between items-center bg-white p-2.5 rounded border border-slate-150">
                          <span className="font-bold text-slate-800">Mansi K. Patel</span>
                          <span className="font-bold text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded">PRESENT (94%)</span>
                        </div>
                        <div className="flex justify-between items-center bg-white p-2.5 rounded border border-slate-150">
                          <span className="font-bold text-slate-800">Devam S. Joshi</span>
                          <span className="font-bold text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded">PRESENT (96%)</span>
                        </div>
                        <div className="flex justify-between items-center bg-white p-2.5 rounded border border-slate-150">
                          <span className="font-bold text-slate-800">Bhavya R. Rathod</span>
                          <span className="font-bold text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded">ABSENT (82%)</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => alert("Batch 10-A attendance sheet locked and pushed automatically to parent SMS dashboards.")}
                        className="w-full mt-4 bg-primary hover:bg-secondary text-gold-light text-xs font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Submit Batch Attendance
                      </button>
                    </div>
                  </div>

                  {/* Right 2 columns: Dynamic publishers */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Notice Board Publisher Form */}
                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                      <div className="flex items-center gap-2 mb-4 border-b border-slate-200 pb-3">
                        <Bell className="w-5 h-5 text-gold" />
                        <h4 className="font-bold text-primary">Notice Board Publisher (Active Notice Simulator)</h4>
                      </div>
                      
                      <form onSubmit={handleAddNotice} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                          <div>
                            <label className="text-xs font-semibold text-slate-700 block mb-1">Notice Heading / Title:</label>
                            <input
                              type="text"
                              value={newNoticeTitle}
                              onChange={(e) => setNewNoticeTitle(e.target.value)}
                              placeholder="e.g., Sunday Board Preparation Mock test"
                              className="w-full bg-white border border-slate-200 rounded-lg text-xs px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-gold"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-xs font-semibold text-slate-700 block mb-1">Notice Body / Direct instructions for student and parents:</label>
                          <textarea
                            value={newNoticeContent}
                            onChange={(e) => setNewNoticeContent(e.target.value)}
                            placeholder="Type important classroom guidelines or announcements..."
                            rows={3}
                            className="w-full bg-white border border-slate-200 rounded-lg text-xs px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-gold"
                          />
                        </div>

                        <div className="flex justify-end">
                          <button
                            type="submit"
                            className="bg-gradient-to-r from-gold to-gold-dark hover:from-gold-dark hover:to-gold text-primary font-bold text-xs px-6 py-2.5 rounded-lg shadow transition flex items-center gap-1"
                          >
                            <Plus className="w-4 h-4" />
                            Publish Live Notice
                          </button>
                        </div>
                      </form>
                    </div>

                    {/* Result and Grade Entry management */}
                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                      <div className="flex items-center gap-2 mb-4 border-b border-slate-200 pb-3">
                        <Award className="w-5 h-5 text-gold" />
                        <h4 className="font-bold text-primary">Report Card Entry System (Modify Grades)</h4>
                      </div>
                      
                      <form onSubmit={handleAddPerformance} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div>
                          <label className="text-xs font-semibold text-slate-700 block mb-1">Student:</label>
                          <select 
                            value={selectedStudentGrade}
                            onChange={(e) => setSelectedStudentGrade(e.target.value)}
                            className="w-full text-xs rounded-lg border border-slate-200 bg-white px-3 py-2 font-bold text-slate-800Focus text-slate-700 focus:outline-none"
                          >
                            <option>Mansi Patel</option>
                            <option>Devam S. Joshi</option>
                            <option>Kunal K. Patel</option>
                          </select>
                        </div>

                        <div className="md:col-span-2">
                          <label className="text-xs font-semibold text-slate-700 block mb-1">Subject / Practice Test Module:</label>
                          <input
                            type="text"
                            value={newSubjectName}
                            onChange={(e) => setNewSubjectName(e.target.value)}
                            placeholder="e.g., Olympiad Mock test - Chapter 4"
                            className="w-full bg-white border border-slate-200 rounded-lg text-xs px-3 py-2 text-slate-800 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-xs font-semibold text-slate-700 block mb-1">Mark Score (/100):</label>
                          <div className="flex gap-2">
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={newScore}
                              onChange={(e) => setNewScore(Number(e.target.value))}
                              className="w-full bg-white border border-slate-200 rounded-lg text-xs px-2 py-2 text-slate-800 focus:outline-none"
                            />
                            <button
                              type="submit"
                              className="bg-primary hover:bg-secondary text-gold-light text-xs font-bold px-3 py-2 rounded-lg flex items-center justify-center transition"
                            >
                              Save
                            </button>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
