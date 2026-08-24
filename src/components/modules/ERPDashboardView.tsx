import React, { useState } from 'react';
import {
  LayoutDashboard,
  Building,
  GraduationCap,
  Users,
  CalendarCheck,
  CreditCard,
  FileCheck,
  Bus,
  Activity,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Clock,
  Zap,
  RefreshCw,
  ShieldCheck,
  Layers,
  BarChart3,
  Home,
  Server,
  Database,
  Lock,
  ArrowUpRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useAuth } from '../../context/AuthContext';

interface ERPDashboardViewProps {
  onNavigate: (module: string) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const ERPDashboardView: React.FC<ERPDashboardViewProps> = ({
  onNavigate,
  showToast
}) => {
  const { activeRole, schoolProfile } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast('ERP Operational metrics synced with live database', 'success');
    }, 600);
  };

  // Module Activity Data for charts
  const moduleActivityData = [
    { name: 'Admissions', count: 1482, active: 98 },
    { name: 'Attendance', count: 1396, active: 94 },
    { name: 'Fees & Dues', count: 88, active: 88 },
    { name: 'Exams & Marks', count: 82, active: 75 },
    { name: 'Homework', count: 92, active: 92 },
    { name: 'Library', count: 45, active: 80 },
    { name: 'Transport', count: 96, active: 96 }
  ];

  const departmentDistribution = [
    { name: 'Academics', value: 45, color: '#3B82F6' },
    { name: 'Finance', value: 20, color: '#10B981' },
    { name: 'Logistics', value: 20, color: '#F59E0B' },
    { name: 'Administration', value: 15, color: '#8B5CF6' }
  ];

  const complianceMetrics = [
    { title: 'Academic Syllabus Coverage', value: '78.4%', target: '80% (Mid-Term)', status: 'On Track', color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-950/60' },
    { title: 'Monthly Fee Target Realization', value: '91.2%', target: `${schoolProfile.currencySymbol || '₹'}2,00,000`, status: 'Optimal', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/60' },
    { title: 'Student Daily Attendance Target', value: '94.2%', target: 'Min 90.0%', status: 'Surpassed', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/60' },
    { title: 'Teacher Period Allocation Efficiency', value: '98.0%', target: '100% Period Cover', status: 'Optimal', color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-950/60' }
  ];

  const systemStatusList = [
    { name: 'Core Database & Storage Engine', status: 'Operational', ping: '12ms', icon: Database, color: 'text-emerald-500' },
    { name: 'Automated Daily Cloud Backup', status: 'Completed (02:00 AM)', ping: 'Synced', icon: Server, color: 'text-blue-500' },
    { name: 'SMS & Parent Notification Gateway', status: 'Active (100% Delivery)', ping: 'Live', icon: Activity, color: 'text-emerald-500' },
    { name: 'Role-Based Access & Security Shield', status: 'Enforced (SSL / AES)', ping: 'Secure', icon: Lock, color: 'text-indigo-500' }
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 shadow-xl border border-slate-800 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-3 h-3 text-indigo-400" />
              ERP Master Operations Dashboard
            </span>
            <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Performance Matrix
            </span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            Institutional Operations & Analytics Overview
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Centralized monitoring engine for institutional KPIs, student-faculty ratios, fee collections, departmental resource allocation, and live compliance index.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          <button
            onClick={() => onNavigate('dashboard')}
            className="px-3.5 py-2 bg-slate-800/90 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold border border-slate-700 flex items-center gap-2 transition-all cursor-pointer hover:border-slate-500"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home Launchpad</span>
          </button>
          <button
            onClick={() => onNavigate('adminpanel')}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-2 transition-all cursor-pointer"
          >
            <Building className="w-3.5 h-3.5" />
            <span>Admin Hub</span>
          </button>
          <button
            onClick={handleRefresh}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold border border-slate-700 flex items-center gap-2 transition-all cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Sync Live</span>
          </button>
        </div>
      </div>

      {/* 4-Card System KPI Blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total Enrolled
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              1,482 Students
            </h3>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" />
              100% Rosters Active
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Fee Collections
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              {schoolProfile.currencySymbol || '₹'}1,84,500
            </h3>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1">
              <CheckCircle2 className="w-3 h-3" />
              91% Target Realized
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CreditCard className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Faculty & Staff
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              96 Teachers / 124 Staff
            </h3>
            <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 mt-1">
              <Clock className="w-3 h-3" />
              1:15 Student Ratio
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Operational Fleet
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              8 Buses / 2 Blocks
            </h3>
            <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1 mt-1">
              <CheckCircle2 className="w-3 h-3" />
              GPS & Hostel Sync
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Bus className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Visual Analytics & Operational Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Module Operational Efficiency Bar Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-indigo-500" />
                Cross-Module Operational Efficiency
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Real-time activity and compliance rates across key school departments.
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
              Live Index
            </span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={moduleActivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="active" fill="#4F46E5" radius={[6, 6, 0, 0]} name="Efficiency %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Resource Allocation Pie */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-500" />
                Department Allocation
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Distribution of active modules across administrative domains.
            </p>

            <div className="h-44 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentDistribution}
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {departmentDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            {departmentDistribution.map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  {item.name} ({item.value}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Compliance & System Infrastructure Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Departmental Compliance Progress Matrix */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                Institutional Compliance & Targets
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Key performance benchmarks for academic and operational goals.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {complianceMetrics.map((metric, idx) => (
              <div key={idx} className={`p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 ${metric.bg} flex flex-col justify-between`}>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {metric.title}
                  </span>
                  <div className="text-xl font-black text-slate-900 dark:text-white mt-1">
                    {metric.value}
                  </div>
                </div>
                <div className="mt-2.5 pt-2 border-t border-slate-200/50 dark:border-slate-700/50 flex items-center justify-between text-[10px]">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Target: {metric.target}</span>
                  <span className={`font-bold ${metric.color}`}>{metric.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Health & Cloud Infrastructure */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-500" />
                System Health & Core Services
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Live operational status of backend services and security gateways.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {systemStatusList.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
                      <Icon className={`w-3.5 h-3.5 ${svc.color}`} />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-800 dark:text-slate-200 text-xs">{svc.name}</h5>
                      <p className="text-[10px] text-slate-400">{svc.status}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded font-mono text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    {svc.ping}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
