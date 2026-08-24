import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { PERMANENT_BRAND_LOGO } from '../../assets/brandLogo';
import {
  Bell,
  Sun,
  Moon,
  Search,
  ChevronDown,
  ShieldCheck,
  UserCheck,
  GraduationCap,
  Calendar,
  LogOut,
  User as UserIcon,
  BookOpen,
  DollarSign,
  Users,
  Home,
  LayoutDashboard,
  ArrowLeft
} from 'lucide-react';
import { UserRole } from '../../types';
import { initialNotifications } from '../../data/mockDatabase';

interface NavbarProps {
  onToggleSidebar: () => void;
  onNavigate: (module: string) => void;
  onBack?: () => void;
  canGoBack?: boolean;
  activeModule?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, onNavigate, onBack, canGoBack, activeModule }) => {
  const { user, activeRole, switchRole, schoolProfile, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);

  const rolesList: { role: UserRole; label: string; desc: string; icon: React.ReactNode; color: string }[] = [
    { role: 'School Admin', label: 'School Admin', desc: 'Full institutional operations & settings', icon: <UserCheck className="w-4 h-4" />, color: 'bg-indigo-500' },
    { role: 'Principal', label: 'Principal', desc: 'Academic governance, faculty & reports', icon: <GraduationCap className="w-4 h-4" />, color: 'bg-blue-500' },
    { role: 'Teacher', label: 'Teacher', desc: 'Classes, attendance, marks & homework', icon: <BookOpen className="w-4 h-4" />, color: 'bg-emerald-500' },
    { role: 'Student', label: 'Student', desc: 'My timetable, attendance, marks & fees', icon: <GraduationCap className="w-4 h-4" />, color: 'bg-amber-500' },
    { role: 'Parent', label: 'Parent', desc: 'Ward tracking, attendance, fees & bus', icon: <Users className="w-4 h-4" />, color: 'bg-teal-500' },
    { role: 'Accountant', label: 'Accountant', desc: 'Fee collections, receipts & payroll', icon: <DollarSign className="w-4 h-4" />, color: 'bg-rose-500' },
    { role: 'Librarian', label: 'Librarian', desc: 'Book catalog, issues & return fines', icon: <BookOpen className="w-4 h-4" />, color: 'bg-cyan-500' }
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3">
        {/* Left: Brand & Mobile Toggle & Back Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle Sidebar"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Top Back Button */}
          {(canGoBack || (activeModule && activeModule !== 'dashboard')) && (
            <button
              onClick={onBack || (() => onNavigate('dashboard'))}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs rounded-lg transition-all shadow-md shadow-blue-500/20 active:scale-95 cursor-pointer shrink-0"
              title="Go back to previous page"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          )}

          {/* School Brand */}
          <div
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
            title="Go to Home Dashboard"
          >
            <img
              src={schoolProfile.logoUrl || PERMANENT_BRAND_LOGO}
              alt="Logo"
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                if (target.src !== PERMANENT_BRAND_LOGO) {
                  target.src = PERMANENT_BRAND_LOGO;
                }
              }}
              className="w-9 h-9 rounded-lg object-cover ring-2 ring-indigo-500/30 group-hover:scale-105 transition-transform"
            />
            <div className="hidden sm:block">
              <h1 className="text-base font-bold text-slate-900 dark:text-white leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {schoolProfile.name}
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  ERP Control System
                </span>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                  <Calendar className="w-2.5 h-2.5" />
                  {schoolProfile.academicSession}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Global Search */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search students, teachers, fees, roll numbers..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-100 dark:bg-slate-800/80 border border-transparent focus:border-indigo-500 rounded-lg text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none transition-all"
            />
          </div>
        </div>

        {/* Right: Actions, Theme, Role Switcher, Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dashboard Quick Button */}
          <button
            onClick={() => onNavigate('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-all shadow-xs active:scale-95 cursor-pointer ${
              activeModule === 'dashboard'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white'
            }`}
            title="Go to Dashboard"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </button>

          {/* Quick Role Switcher */}
          <div className="relative">
            <button
              onClick={() => {
                setShowRoleMenu(!showRoleMenu);
                setShowNotifMenu(false);
                setShowProfileMenu(false);
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {activeRole}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showRoleMenu && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl py-2 z-50 animate-fade-in">
                <div className="px-3 py-1.5 border-b border-slate-100 dark:border-slate-800 mb-1 flex items-center justify-between">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Switch User Role
                  </p>
                  <span className="text-[10px] text-blue-500 font-semibold">RBAC Active</span>
                </div>
                <div className="max-h-80 overflow-y-auto space-y-0.5 px-1">
                  {rolesList.map(r => (
                    <button
                      key={r.role}
                      onClick={() => {
                        switchRole(r.role);
                        setShowRoleMenu(false);
                      }}
                      className={`w-full flex items-start gap-2.5 p-2 rounded-lg text-xs text-left transition-colors cursor-pointer ${
                        activeRole === r.role
                          ? 'bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 border border-transparent'
                      }`}
                    >
                      <span className={`p-1.5 rounded-lg text-white ${r.color} shrink-0 mt-0.5`}>
                        {r.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className={`font-bold ${activeRole === r.role ? 'text-blue-700 dark:text-blue-300' : 'text-slate-900 dark:text-white'}`}>
                            {r.role}
                          </span>
                          {activeRole === r.role && (
                            <span className="text-[9px] font-bold uppercase px-1.5 py-0.2 rounded bg-blue-600 text-white">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                          {r.desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifMenu(!showNotifMenu);
                setShowRoleMenu(false);
                setShowProfileMenu(false);
              }}
              className="relative p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold text-white bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl py-2 z-50 animate-fade-in">
                <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      className={`p-3 text-xs transition-colors ${
                        n.read ? 'opacity-70' : 'bg-indigo-50/40 dark:bg-indigo-950/30 font-medium'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          {n.title}
                        </span>
                        <span className="text-[10px] text-slate-400">{n.timestamp}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 leading-normal">
                        {n.message}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowRoleMenu(false);
                setShowNotifMenu(false);
              }}
              className="flex items-center gap-2 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/20"
              />
              <span className="hidden lg:block text-xs font-medium text-slate-700 dark:text-slate-200">
                {user.name}
              </span>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl py-2 z-50 animate-fade-in">
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {user.name}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                </div>
                <button
                  onClick={() => {
                    onNavigate('settings');
                    setShowProfileMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <UserIcon className="w-4 h-4" />
                  Profile & Settings
                </button>
                <div className="border-t border-slate-100 dark:border-slate-800 mt-1 pt-1">
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
