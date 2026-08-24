import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { PERMANENT_BRAND_LOGO } from '../../assets/brandLogo';
import {
  LayoutDashboard,
  LayoutGrid,
  GraduationCap,
  Users,
  BookOpen,
  Calendar,
  CalendarCheck,
  CreditCard,
  FileCheck,
  BookMarked,
  Library,
  Bus,
  Building2,
  Building,
  BadgeDollarSign,
  Package,
  MessageSquare,
  FileSpreadsheet,
  Settings,
  ShieldCheck,
  ShieldAlert,
  LogOut,
  X,
  ChevronDown
} from 'lucide-react';

interface SidebarProps {
  activeModule: string;
  onSelectModule?: (module: string) => void;
  setActiveModule?: (module: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  onSelectModule,
  setActiveModule,
  isOpen = false,
  onClose
}) => {
  const { activeRole, user, canAccess, logout, switchRole, schoolProfile } = useAuth();
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  const availableRoles: UserRole[] = [
    'School Admin',
    'Principal',
    'Teacher',
    'Student',
    'Parent',
    'Accountant',
    'Librarian'
  ];

  const handleSelect = (id: string) => {
    if (onSelectModule) onSelectModule(id);
    if (setActiveModule) setActiveModule(id);
    if (onClose) onClose();
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard, badge: 'LIVE' },
    { id: 'erpdashboard', label: 'ERP Operations Dashboard', icon: LayoutGrid, badge: 'OPS' },
    { id: 'adminpanel', label: 'School Admin Panel', icon: Building, badge: 'HUB' },
    { id: 'students', label: 'Student Management', icon: GraduationCap, badge: '1,482' },
    { id: 'teachers', label: 'Teacher Management', icon: Users, badge: '96' },
    { id: 'timetable', label: 'Class & Timetable', icon: Calendar, badge: 'Matrix' },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck, badge: 'Today' },
    { id: 'fees', label: 'Fees & Accounting', icon: CreditCard, badge: 'Revenue' },
    { id: 'exams', label: 'Examinations & Marks', icon: FileCheck, badge: 'Terms' },
    { id: 'homework', label: 'Homework & Assignments', icon: BookMarked, badge: null },
    { id: 'library', label: 'Library Management', icon: Library, badge: null },
    { id: 'transport', label: 'Transport System', icon: Bus, badge: null },
    { id: 'hostel', label: 'Hostel Management', icon: Building2, badge: null },
    { id: 'payroll', label: 'HR & Payroll', icon: BadgeDollarSign, badge: null },
    { id: 'inventory', label: 'Inventory & Assets', icon: Package, badge: null },
    { id: 'communication', label: 'Notices & Comm', icon: MessageSquare, badge: 'Live' },
    { id: 'reports', label: 'Reports & Export', icon: FileSpreadsheet, badge: 'PDF/XLS' },
    { id: 'settings', label: 'System & Database', icon: Settings, badge: 'MySQL' }
  ];

  const filteredItems = navItems.filter(item => canAccess(item.id));

  return (
    <>
      {/* Click-outside backdrop overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0F172A] border-r border-slate-800 flex flex-col transition-transform duration-300 transform shadow-2xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-4 flex items-center justify-between border-b border-slate-800/80">
          <div className="flex items-center space-x-3">
            <img
              src={schoolProfile.logoUrl || PERMANENT_BRAND_LOGO}
              alt="Logo"
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                if (target.src !== PERMANENT_BRAND_LOGO) {
                  target.src = PERMANENT_BRAND_LOGO;
                }
              }}
              className="w-9 h-9 rounded-lg object-cover ring-1 ring-blue-500/30 shadow-md shadow-blue-500/20 shrink-0"
            />
            <div className="text-white font-bold leading-tight">
              {schoolProfile.name || 'School Management System'}
              <span className="block text-[11px] text-slate-400 font-normal tracking-wide">
                School ERP Portal
              </span>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              title="Close Menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

      {/* Role Banner & Switcher */}
      <div className="relative px-4 py-3 bg-slate-900/80 border-b border-slate-800/80">
        <button
          onClick={() => setIsRoleDropdownOpen(prev => !prev)}
          className="w-full flex items-center justify-between group hover:opacity-90 transition-opacity"
          title="Click to Switch Role"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              Role: <span className="text-blue-400 underline decoration-blue-500/50 underline-offset-2">{activeRole}</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isRoleDropdownOpen ? 'rotate-180' : ''}`} />
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-900/50 text-blue-300 font-mono font-medium border border-blue-700/50">
              Switch
            </span>
          </div>
        </button>

        {isRoleDropdownOpen && (
          <div className="absolute left-3 right-3 top-full mt-1 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-2 z-50 max-h-56 overflow-y-auto custom-scrollbar">
            <p className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
              Select User Role
            </p>
            {availableRoles.map(r => (
              <button
                key={r}
                onClick={() => {
                  switchRole(r);
                  setIsRoleDropdownOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold transition-colors ${
                  activeRole === r
                    ? 'bg-blue-600/30 text-blue-300 font-bold border-l-2 border-blue-500'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span>{r}</span>
                {activeRole === r && (
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto custom-scrollbar">
        {filteredItems.map(item => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-r-md text-xs font-semibold transition-all duration-150 group ${
                isActive
                  ? 'bg-blue-600/20 border-l-4 border-blue-500 text-white font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/80 border-l-4 border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-blue-400' : 'text-slate-400 group-hover:text-blue-400'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    isActive
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer User Info */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 overflow-hidden">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-9 h-9 rounded-full object-cover border border-slate-700"
            />
            <div className="text-xs text-white truncate">
              <div className="font-bold truncate">{user.name}</div>
              <div className="text-[10px] text-slate-400">{user.role}</div>
            </div>
          </div>
          <button
            onClick={logout}
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
    </>
  );
};
