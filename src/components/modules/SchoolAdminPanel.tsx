import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Building,
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  FileCheck2,
  UserCheck,
  Megaphone,
  GraduationCap,
  Sparkles,
  DollarSign,
  Plus,
  Search,
  Trash2,
  Edit,
  Send,
  SlidersHorizontal,
  CalendarCheck,
  Award,
  ChevronRight,
  ShieldCheck,
  Building2,
  Check,
  BookOpen,
  ArrowLeft
} from 'lucide-react';

interface SchoolAdminPanelProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  onNavigate?: (module: string) => void;
}

export const SchoolAdminPanel: React.FC<SchoolAdminPanelProps> = ({ showToast, onNavigate }) => {
  const { schoolProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'staff_leaves' | 'admissions' | 'notices' | 'coordinators'>('overview');

  // Staff Leave Requests State
  const [leaveRequests, setLeaveRequests] = useState([
    { id: 'l-1', staffName: 'Prof. Robert Langdon', dept: 'History & Arts', dates: '12 Aug - 14 Aug (3 days)', reason: 'Attending Academic Conference', substitute: 'Dr. Eleanor Vance', status: 'Pending' },
    { id: 'l-2', staffName: 'Dr. Sarah Connor', dept: 'Physics & STEM', dates: '15 Aug (1 day)', reason: 'Medical Checkup', substitute: 'Mr. Alan Turing', status: 'Pending' },
    { id: 'l-3', staffName: 'Mrs. Martha Kent', dept: 'Mathematics', dates: '08 Aug - 09 Aug', reason: 'Personal Family Function', substitute: 'Prof. Charles Xavier', status: 'Approved' },
  ]);

  // Admission Requests & Fee Discounts
  const [admissionRequests, setAdmissionRequests] = useState([
    { id: 'adm-101', studentName: 'Rohan Sharma', grade: 'Class 11 - Science', parentName: 'Sanjay Sharma', feeConcession: '15% Merit Scholarship', score: '94.2% in Class 10', status: 'Pending Review' },
    { id: 'adm-102', studentName: 'Ananya Roy', grade: 'Class 9 - A', parentName: 'Debabrata Roy', feeConcession: '10% Sibling Concession', score: '88.5% in Class 8', status: 'Pending Review' },
    { id: 'adm-103', studentName: 'Karan Malhotra', grade: 'Class 6 - B', parentName: 'Vikram Malhotra', feeConcession: 'None (Standard)', score: '91.0% Entrance Test', status: 'Approved' },
  ]);

  // Campus Notices
  const [notices, setNotices] = useState([
    { id: 'not-1', title: 'Independence Day Flag Hoisting & Cultural Event', target: 'All Teachers, Students & Parents', date: '15 Aug 2026', priority: 'High', author: 'Principal Office' },
    { id: 'not-2', title: 'First Term Examination Schedule & Admit Card Issue', target: 'Class 9 to Class 12 Students', date: '20 Aug 2026', priority: 'Urgent', author: 'School Admin' },
    { id: 'not-3', title: 'Parent-Teacher Meeting (PTM) for Mid-Term Progress', target: 'Parents & Teachers', date: '28 Aug 2026', priority: 'Normal', author: 'Academic Coordinator' },
  ]);

  // New Notice Form State
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeTarget, setNewNoticeTarget] = useState('All');
  const [newNoticePriority, setNewNoticePriority] = useState('High');

  // Class Coordinators
  const [classCoordinators, setClassCoordinators] = useState([
    { id: 'cc-1', classGrade: 'Class 12 - Science', teacher: 'Dr. Sarah Connor', studentsCount: 42, room: 'Room 301 (Lab Block)', performance: '98% Pass Rate' },
    { id: 'cc-2', classGrade: 'Class 12 - Commerce', teacher: 'Prof. Robert Langdon', studentsCount: 38, room: 'Room 304 (Main Wing)', performance: '95% Pass Rate' },
    { id: 'cc-3', classGrade: 'Class 10 - A', teacher: 'Mrs. Martha Kent', studentsCount: 45, room: 'Room 202 (Central Wing)', performance: '92% Attendance' },
    { id: 'cc-4', classGrade: 'Class 8 - B', teacher: 'Mr. Alan Turing', studentsCount: 40, room: 'Room 105 (Junior Wing)', performance: '96% Attendance' },
  ]);

  const handleApproveLeave = (id: string) => {
    setLeaveRequests(prev => prev.map(item => item.id === id ? { ...item, status: 'Approved' } : item));
    showToast('Staff leave application APPROVED successfully', 'success');
  };

  const handleRejectLeave = (id: string) => {
    setLeaveRequests(prev => prev.map(item => item.id === id ? { ...item, status: 'Rejected' } : item));
    showToast('Staff leave application REJECTED', 'error');
  };

  const handleApproveAdmission = (id: string) => {
    setAdmissionRequests(prev => prev.map(item => item.id === id ? { ...item, status: 'Approved' } : item));
    showToast('Admission & Fee concession APPROVED', 'success');
  };

  const handleRejectAdmission = (id: string) => {
    setAdmissionRequests(prev => prev.map(item => item.id === id ? { ...item, status: 'Rejected' } : item));
    showToast('Admission request declined', 'error');
  };

  const handleCreateNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle.trim()) return;

    const newObj = {
      id: `not-${Date.now()}`,
      title: newNoticeTitle,
      target: newNoticeTarget === 'All' ? 'All Teachers, Students & Parents' : newNoticeTarget,
      date: 'Today',
      priority: newNoticePriority,
      author: 'School Admin'
    };

    setNotices([newObj, ...notices]);
    setNewNoticeTitle('');
    showToast('New Official Notice published to campus portal!', 'success');
  };

  const handleDeleteNotice = (id: string) => {
    setNotices(prev => prev.filter(n => n.id !== id));
    showToast('Notice removed from public board', 'info');
  };

  return (
    <div className="space-y-6">
      {onNavigate && (
        <button
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors border border-slate-700 shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-blue-400" />
          <span>Back to Main Dashboard</span>
        </button>
      )}

      {/* School Admin Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-6 shadow-xl border border-blue-700/40">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-10">
          <Building className="w-80 h-80 text-blue-300" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-400/30 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                School Administration Hub
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Academic Session 2026-2027
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-3">
              {schoolProfile?.name || 'St. Xavier International School'} Admin Panel
            </h1>
            <p className="text-xs lg:text-sm text-slate-300 max-w-2xl">
              Day-to-day school operations management, staff approvals, admission concessions, official notices, and class coordinator assignments.
            </p>
          </div>

          <div className="flex flex-wrap md:flex-col gap-2 shrink-0">
            <div className="bg-slate-900/80 backdrop-blur-md px-4 py-2.5 rounded-xl border border-blue-500/30 text-xs flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600/30 text-blue-300 flex items-center justify-center font-bold">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Campus Status</span>
                <span className="font-extrabold text-emerald-400">● 100% Operational</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800 scrollbar-none">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${
            activeTab === 'overview'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Building className="w-4 h-4" />
          Campus Operations Overview
        </button>

        <button
          onClick={() => setActiveTab('staff_leaves')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${
            activeTab === 'staff_leaves'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          Staff Leaves & Substitutes ({leaveRequests.filter(l => l.status === 'Pending').length})
        </button>

        <button
          onClick={() => setActiveTab('admissions')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${
            activeTab === 'admissions'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          Admissions & Fee Discounts ({admissionRequests.filter(a => a.status === 'Pending Review').length})
        </button>

        <button
          onClick={() => setActiveTab('notices')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${
            activeTab === 'notices'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Megaphone className="w-4 h-4" />
          Official Campus Broadcasts ({notices.length})
        </button>

        <button
          onClick={() => setActiveTab('coordinators')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${
            activeTab === 'coordinators'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Award className="w-4 h-4" />
          Class Teacher Assignments
        </button>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">Student Attendance</span>
                <div className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
                  1,398 / 1,482
                </div>
                <span className="text-[10px] font-extrabold text-emerald-500">94.3% Present Today</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">Faculty Presence</span>
                <div className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
                  94 / 96 Active
                </div>
                <span className="text-[10px] font-extrabold text-amber-500">2 On Leave Today</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <UserCheck className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">Counter Fee Receipt</span>
                <div className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
                  $14,250
                </div>
                <span className="text-[10px] font-extrabold text-indigo-500">Collected Today</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">Pending Approvals</span>
                <div className="text-xl font-black text-amber-600 dark:text-amber-400 mt-0.5">
                  {leaveRequests.filter(l => l.status === 'Pending').length + admissionRequests.filter(a => a.status === 'Pending Review').length} Items
                </div>
                <span className="text-[10px] text-slate-400 font-semibold">Requires Admin Action</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Quick Action Tasks */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
              Admin Urgent Tasks & Quick Controls
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-blue-500" />
                    Teacher Leaves
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    {leaveRequests.filter(l => l.status === 'Pending').length} Pending
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Review faculty leave applications and confirm substitute arrangements.
                </p>
                <button
                  onClick={() => setActiveTab('staff_leaves')}
                  className="w-full mt-2 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1"
                >
                  Review Leaves <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-emerald-500" />
                    New Admissions
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {admissionRequests.filter(a => a.status === 'Pending Review').length} New
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Approve new student profiles and review merit fee discount concessions.
                </p>
                <button
                  onClick={() => setActiveTab('admissions')}
                  className="w-full mt-2 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1"
                >
                  Review Admissions <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Megaphone className="w-4 h-4 text-purple-500" />
                    School Broadcast
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                    Live Board
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Publish emergency announcements to parents, teachers, and student apps.
                </p>
                <button
                  onClick={() => setActiveTab('notices')}
                  className="w-full mt-2 py-1.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1"
                >
                  Publish Notice <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: STAFF LEAVES */}
      {activeTab === 'staff_leaves' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-blue-500" />
              Faculty Leave Approvals & Substitute Arrangements
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Approve or reject teacher leave requests and assign substitute teachers to keep period timetables running smoothly.
            </p>
          </div>

          <div className="space-y-3">
            {leaveRequests.map(req => (
              <div
                key={req.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{req.staffName}</h4>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                      {req.dept}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                      req.status === 'Approved' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' :
                      req.status === 'Rejected' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' :
                      'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                    }`}>
                      {req.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-400">Duration:</span> {req.dates} — <span className="font-semibold text-slate-400">Reason:</span> "{req.reason}"
                  </p>
                  <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                    <BookOpen className="w-3 h-3 inline" />
                    Assigned Substitute Teacher: {req.substitute}
                  </p>
                </div>

                {req.status === 'Pending' && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleApproveLeave(req.id)}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1 shadow-sm"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleRejectLeave(req.id)}
                      className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1 shadow-sm"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ADMISSIONS & DISCOUNTS */}
      {activeTab === 'admissions' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-emerald-500" />
              New Admissions & Fee Discount Concessions
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Admin approval authority for new student enrollments, merit scholarships, and sibling fee concessions.
            </p>
          </div>

          <div className="space-y-3">
            {admissionRequests.map(adm => (
              <div
                key={adm.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{adm.studentName}</h4>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                      {adm.grade}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                      adm.status === 'Approved' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' :
                      adm.status === 'Rejected' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' :
                      'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                    }`}>
                      {adm.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-400">Parent:</span> {adm.parentName} — <span className="font-semibold text-slate-400">Entrance Score:</span> {adm.score}
                  </p>

                  <p className="text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 inline" />
                    Requested Discount: {adm.feeConcession}
                  </p>
                </div>

                {adm.status === 'Pending Review' && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleApproveAdmission(adm.id)}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1 shadow-sm"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Approve Admission
                    </button>
                    <button
                      onClick={() => handleRejectAdmission(adm.id)}
                      className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1 shadow-sm"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Decline
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: OFFICIAL NOTICES */}
      {activeTab === 'notices' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Create Notice Box */}
          <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-purple-500" />
              Publish Official Notice
            </h3>

            <form onSubmit={handleCreateNotice} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Notice Title / Subject</label>
                <input
                  type="text"
                  placeholder="e.g. Science Exhibition Registration Open..."
                  value={newNoticeTitle}
                  onChange={e => setNewNoticeTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Target Audience</label>
                <select
                  value={newNoticeTarget}
                  onChange={e => setNewNoticeTarget(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="All">All Teachers, Students & Parents</option>
                  <option value="Teachers Only">Teachers & Staff Only</option>
                  <option value="Parents Only">Parents Only</option>
                  <option value="Students Only">Students Only</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Priority Tag</label>
                <select
                  value={newNoticePriority}
                  onChange={e => setNewNoticePriority(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="High">High Priority</option>
                  <option value="Urgent">Urgent Alert</option>
                  <option value="Normal">Normal Announcement</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-extrabold rounded-lg transition-colors shadow-md flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                Publish Announcement
              </button>
            </form>
          </div>

          {/* Published Notice Stream */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
              Active School Board Broadcasts ({notices.length})
            </h3>

            <div className="space-y-3">
              {notices.map(not => (
                <div key={not.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                        not.priority === 'Urgent' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' :
                        not.priority === 'High' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                        'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                      }`}>
                        {not.priority}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{not.date}</span>
                    </div>

                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{not.title}</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Target: <span className="font-semibold text-slate-700 dark:text-slate-300">{not.target}</span> • Author: {not.author}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteNotice(not.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded transition-colors"
                    title="Remove notice"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: CLASS COORDINATORS */}
      {activeTab === 'coordinators' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4 text-violet-500" />
              Class Teacher & Grade Coordinator Assignments
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Assign lead class teachers, monitor room allocations, and check class performance stats.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {classCoordinators.map(cc => (
              <div key={cc.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-violet-600 dark:text-violet-400 uppercase">Class Coordinator</span>
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">{cc.classGrade}</h4>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    {cc.performance}
                  </span>
                </div>

                <div className="text-xs space-y-1 border-t border-slate-200 dark:border-slate-700 pt-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Class Teacher:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{cc.teacher}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Assigned Room:</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{cc.room}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Strength:</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">{cc.studentsCount} Enrolled</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
