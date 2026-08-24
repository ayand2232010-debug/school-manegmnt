import React, { useEffect, useState } from 'react';
import {
  Users,
  GraduationCap,
  CalendarCheck,
  DollarSign,
  TrendingUp,
  Clock,
  BookOpen,
  AlertCircle,
  FileText,
  Plus,
  Calendar,
  Building,
  LayoutDashboard,
  LayoutGrid,
  ShieldCheck,
  Library,
  Bus,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface DashboardViewProps {
  onNavigate: (module: string) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigate,
  showToast
}) => {
  const { schoolProfile, activeRole, canAccess, user } = useAuth();
  const [stats, setStats] = useState({
    totalStudents: 1482,
    totalTeachers: 96,
    totalStaff: 124,
    totalClasses: 18,
    attendancePercentage: 94.2,
    feesCollected: 184500,
    pendingFees: 24000,
    upcomingExams: 3,
    noticesCount: 5
  });

  const erpModulesList = [
    { id: 'erpdashboard', name: 'Dashboard Overview', icon: LayoutDashboard, desc: 'Real-time KPIs, live campus analytics & operations overview', color: 'from-blue-600 to-indigo-600', badge: '📊 360° LIVE' },
    { id: 'adminpanel', name: 'School Admin Hub', icon: Building, desc: 'Daily Operations, Approvals & Notices', color: 'from-blue-600 via-indigo-600 to-slate-800', badge: '🏫 ADMIN' },
    { id: 'students', name: 'Student Management', icon: GraduationCap, desc: 'Admissions, Roll Numbers & Profiles', color: 'from-blue-500 to-indigo-600', badge: '1,482 Enrolled' },
    { id: 'teachers', name: 'Teacher Management', icon: Users, desc: 'Faculty Directory, Assignments & Depts', color: 'from-emerald-500 to-teal-600', badge: '96 Active' },
    { id: 'timetable', name: 'Class & Timetable', icon: Calendar, desc: 'Period Matrix, Schedules & Rooms', color: 'from-violet-500 to-purple-600', badge: 'Active Matrix' },
    { id: 'attendance', name: 'Attendance Register', icon: CalendarCheck, desc: 'Daily Marking, Absent Alerts & Logs', color: 'from-amber-500 to-orange-600', badge: '94.2% Today' },
    { id: 'fees', name: 'Fees & Counter Receipts', icon: DollarSign, desc: 'Fee Collections, Invoices & Dues', color: 'from-purple-500 to-pink-600', badge: 'Revenue Hub' },
    { id: 'exams', name: 'Exams & Marksheet', icon: FileText, desc: 'Term Exams, Grading & Report Cards', color: 'from-rose-500 to-red-600', badge: 'Term 1 Marks' },
    { id: 'homework', name: 'Homework & Tasks', icon: BookOpen, desc: 'Daily Homework, Assignments & Notes', color: 'from-cyan-500 to-blue-600', badge: '12 Active' },
    { id: 'library', name: 'Library Management', icon: Library, desc: 'Book Catalog, Issuance & Fine Tracking', color: 'from-teal-500 to-emerald-600', badge: '4,500+ Books' },
    { id: 'transport', name: 'Transport & Buses', icon: Bus, desc: 'Bus Routes, Driver Contact & Fees', color: 'from-indigo-500 to-blue-600', badge: '8 Routes' },
    { id: 'hostel', name: 'Hostel Allotment', icon: Users, desc: 'Dorm Rooms, Warden Logs & Beds', color: 'from-amber-600 to-yellow-600', badge: 'Block A & B' },
    { id: 'payroll', name: 'HR & Payroll Slips', icon: DollarSign, desc: 'Salaries, Allowances & Tax Slips', color: 'from-emerald-600 to-green-600', badge: 'Disbursed' },
    { id: 'inventory', name: 'Inventory & Stock', icon: Clock, desc: 'Lab Assets, Supplies & Equipment', color: 'from-sky-500 to-indigo-600', badge: 'In Stock' },
    { id: 'communication', name: 'Notices & SMS Comm', icon: AlertCircle, desc: 'Parent Broadcasts, Announcements', color: 'from-pink-500 to-rose-600', badge: 'Live Notice' },
    { id: 'reports', name: 'Reports & Export Center', icon: FileText, desc: 'PDF / Excel Custom Export System', color: 'from-blue-600 to-slate-700', badge: 'PDF & XLS' },
    { id: 'settings', name: 'System Settings', icon: TrendingUp, desc: 'School Profile, Roles & Database', color: 'from-slate-700 to-slate-900', badge: 'ERP Core' },
  ];

  // Filter modules according to the active role's permissions
  const accessibleModules = erpModulesList.filter(mod => canAccess(mod.id));

  useEffect(() => {
    fetch('/api/v1/dashboard/stats')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.stats) {
          setStats(data.stats);
        }
      })
      .catch(() => {
        // keep fallback stats
      });
  }, []);

  const getRoleHeaderSubtitle = () => {
    switch (activeRole) {
      case 'Teacher':
        return `Welcome ${user?.name || 'Faculty Member'}. View assigned classes, mark daily student attendance, assign homework, and enter marks.`;
      case 'Student':
        return `Welcome ${user?.name || 'Student'}. Check class timetable, your attendance log, homework tasks, and fee invoices.`;
      case 'Parent':
        return `Welcome ${user?.name || 'Guardian'}. Track your ward's attendance records, exam performance, homework, and fee receipts.`;
      case 'Accountant':
        return `Welcome ${user?.name || 'Accounts Desk'}. Manage student fee collections, cash counter receipts, outstanding dues, and payroll.`;
      case 'Librarian':
        return `Welcome ${user?.name || 'Librarian'}. Search catalog titles, manage book issuance & returns, and record overdue circulation fines.`;
      case 'Principal':
        return `Welcome ${user?.name || 'Principal'}. Institutional oversight, faculty directory, student enrollment, and performance reports.`;
      default:
        return `Real-time control center for admissions, teacher timetables, attendance tracking, fee receipts, examination marks, and institutional analytics.`;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Top Banner / Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-xl p-6 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="bg-blue-500/30 text-blue-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-blue-400/30 uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              {activeRole.toUpperCase()} WORKSPACE
            </span>
            <span className="text-xs text-emerald-400 font-mono">● {accessibleModules.length} Modules Authorized</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Welcome to {schoolProfile.name} ERP
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl">
            {getRoleHeaderSubtitle()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {(activeRole === 'Super Admin' || activeRole === 'School Admin' || activeRole === 'Principal') && (
            <button
              onClick={() => onNavigate('adminpanel')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
            >
              <Building className="w-4 h-4" />
              School Admin Panel
            </button>
          )}
          {canAccess('students') && (activeRole === 'School Admin' || activeRole === 'Super Admin' || activeRole === 'Principal') && (
            <button
              onClick={() => onNavigate('students')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              New Admission
            </button>
          )}
          {canAccess('attendance') && (
            <button
              onClick={() => onNavigate('attendance')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              {activeRole === 'Teacher' ? 'Mark Attendance' : 'Attendance Register'}
            </button>
          )}
          {canAccess('fees') && (activeRole === 'School Admin' || activeRole === 'Accountant' || activeRole === 'Super Admin') && (
            <button
              onClick={() => onNavigate('fees')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
            >
              <DollarSign className="w-4 h-4" />
              Collect Fee
            </button>
          )}
        </div>
      </div>

      {/* 4-Card High Density Metric Grid (Role-Tailored) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1 */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between transition-all hover:shadow-md">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-1">
              {activeRole === 'Teacher' ? 'MY SECTIONS' :
               activeRole === 'Student' || activeRole === 'Parent' ? 'MY ATTENDANCE' :
               activeRole === 'Accountant' ? 'TODAY COLLECTIONS' :
               activeRole === 'Librarian' ? 'TOTAL TITLES' :
               'TOTAL STUDENTS'}
            </span>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              {activeRole === 'Teacher' ? '5 Assigned Classes' :
               activeRole === 'Student' || activeRole === 'Parent' ? '97.4% Present' :
               activeRole === 'Accountant' ? `${schoolProfile.currencySymbol || '₹'} 1,84,500` :
               activeRole === 'Librarian' ? '4,520 Books' :
               stats.totalStudents.toLocaleString()}
            </span>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1.5 font-bold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {activeRole === 'Teacher' ? 'Class 10-A, 10-B, 9-A' :
               activeRole === 'Student' || activeRole === 'Parent' ? 'On track for academic honors' :
               activeRole === 'Accountant' ? '+18% vs yesterday' :
               activeRole === 'Librarian' ? '98.5% cataloged' :
               '+12.4% from last academic year'}
            </span>
          </div>
          <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center shrink-0">
            {activeRole === 'Teacher' ? <Calendar className="w-6 h-6" /> :
             activeRole === 'Student' || activeRole === 'Parent' ? <CalendarCheck className="w-6 h-6" /> :
             activeRole === 'Accountant' ? <DollarSign className="w-6 h-6" /> :
             activeRole === 'Librarian' ? <Library className="w-6 h-6" /> :
             <GraduationCap className="w-6 h-6" />}
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between transition-all hover:shadow-md">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-1">
              {activeRole === 'Teacher' ? 'ENROLLED STUDENTS' :
               activeRole === 'Student' || activeRole === 'Parent' ? 'TODAY PERIODS' :
               activeRole === 'Accountant' ? 'PENDING DUES' :
               activeRole === 'Librarian' ? 'ISSUED IN CIRCULATION' :
               'TEACHING FACULTY'}
            </span>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              {activeRole === 'Teacher' ? '186 Students' :
               activeRole === 'Student' || activeRole === 'Parent' ? '6 Active Periods' :
               activeRole === 'Accountant' ? `${schoolProfile.currencySymbol || '₹'} 24,000` :
               activeRole === 'Librarian' ? '342 Books' :
               stats.totalTeachers.toLocaleString()}
            </span>
            <span className="text-[10px] text-blue-600 dark:text-blue-400 mt-1.5 font-bold flex items-center gap-1">
              <Users className="w-3 h-3" />
              {activeRole === 'Teacher' ? 'Active in Science & Maths' :
               activeRole === 'Student' || activeRole === 'Parent' ? 'Period 1 starts at 08:30 AM' :
               activeRole === 'Accountant' ? '14 Pending invoices' :
               activeRole === 'Librarian' ? 'Avg return cycle: 14 days' :
               '100% Verified Credentials'}
            </span>
          </div>
          <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-lg flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between transition-all hover:shadow-md">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-1">
              {activeRole === 'Teacher' ? 'CLASS ATTENDANCE' :
               activeRole === 'Student' || activeRole === 'Parent' ? 'ACTIVE HOMEWORK' :
               activeRole === 'Accountant' ? 'MONTHLY PAYROLL' :
               activeRole === 'Librarian' ? 'OVERDUE BOOKS' :
               "TODAY'S ATTENDANCE"}
            </span>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              {activeRole === 'Teacher' ? '96.8%' :
               activeRole === 'Student' || activeRole === 'Parent' ? '3 Tasks Due' :
               activeRole === 'Accountant' ? `${schoolProfile.currencySymbol || '₹'} 64,200` :
               activeRole === 'Librarian' ? '18 Titles' :
               `${stats.attendancePercentage}%`}
            </span>
            <span className="text-[10px] text-amber-600 dark:text-amber-400 mt-1.5 font-bold flex items-center gap-1">
              <CalendarCheck className="w-3 h-3" />
              {activeRole === 'Teacher' ? 'Marked for morning session' :
               activeRole === 'Student' || activeRole === 'Parent' ? 'Due by tomorrow 05:00 PM' :
               activeRole === 'Accountant' ? 'Processed on 1st of month' :
               activeRole === 'Librarian' ? 'Automated reminder SMS sent' :
               'Daily biometric sync'}
            </span>
          </div>
          <div className="w-12 h-12 bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 rounded-lg flex items-center justify-center shrink-0">
            <CalendarCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between transition-all hover:shadow-md">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-1">
              {activeRole === 'Teacher' ? 'EXAM MARKS STATUS' :
               activeRole === 'Student' || activeRole === 'Parent' ? 'FEE PAYMENT STATUS' :
               activeRole === 'Accountant' ? 'ACTIVE RECEIPTS' :
               activeRole === 'Librarian' ? 'FINES COLLECTED' :
               'FEES COLLECTION'}
            </span>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              {activeRole === 'Teacher' ? 'Term 1 Verified' :
               activeRole === 'Student' || activeRole === 'Parent' ? 'Paid & Clear' :
               activeRole === 'Accountant' ? '1,420 Receipts' :
               activeRole === 'Librarian' ? `${schoolProfile.currencySymbol || '₹'} 1,240` :
               `${schoolProfile.currencySymbol || '₹'}${stats.feesCollected.toLocaleString()}`}
            </span>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1.5 font-bold flex items-center gap-1">
              <DollarSign className="w-3 h-3" />
              {activeRole === 'Teacher' ? 'Report cards ready' :
               activeRole === 'Student' || activeRole === 'Parent' ? 'Receipt #REC-2026-981' :
               activeRole === 'Accountant' ? '98.7% collection efficiency' :
               activeRole === 'Librarian' ? 'Cash counter synced' :
               '92.4% realization rate'}
            </span>
          </div>
          <div className="w-12 h-12 bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 rounded-lg flex items-center justify-center shrink-0">
            {activeRole === 'Teacher' ? <FileText className="w-6 h-6" /> :
             <DollarSign className="w-6 h-6" />}
          </div>
        </div>
      </div>

      {/* Role-Permitted ERP Function Options Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-sm border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                {activeRole} Available Modules
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                {accessibleModules.length} Permitted
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select any authorized module card below to access your role workspace.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {accessibleModules.map(mod => {
            const Icon = mod.icon;

            return (
              <div
                key={mod.id}
                onClick={() => {
                  onNavigate(mod.id === 'dashboard' ? 'erpdashboard' : mod.id);
                  showToast(`Opening ${mod.name}...`, 'info');
                }}
                className="relative group p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${mod.color} text-white flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                    {mod.badge}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                    <span>{mod.name}</span>
                    <ArrowRight className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {mod.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
