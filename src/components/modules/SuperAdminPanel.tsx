import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  ShieldAlert,
  Server,
  Users,
  Building2,
  Lock,
  Database,
  Activity,
  Key,
  RefreshCw,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Download,
  Power,
  Sliders,
  ShieldCheck,
  UserCheck,
  Zap,
  HardDrive,
  Eye,
  Settings2,
  Sparkles,
  UserPlus,
  Trash2,
  Mail,
  FileCode,
  ArrowLeft
} from 'lucide-react';

interface SuperAdminPanelProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  onNavigate?: (module: string) => void;
}

export const SuperAdminPanel: React.FC<SuperAdminPanelProps> = ({ showToast, onNavigate }) => {
  const { schoolProfile } = useAuth();

  // Super Admin Security Lock Gate State
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    return sessionStorage.getItem('superadmin_unlocked') === 'true';
  });
  const [adminEmail, setAdminEmail] = useState<string>('ayaand2232010@gmail.com');
  const [adminPassword, setAdminPassword] = useState<string>('ad is batsman');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string>('');

  const [activeTab, setActiveTab] = useState<'system' | 'users' | 'branches' | 'security' | 'database'>('system');

  // Control Switches
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [userRegistration, setUserRegistration] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);
  const [apiRateLimit, setApiRateLimit] = useState(true);

  // Search and Filter States
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  // Master Authentication Handler
  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const cleanEmail = adminEmail.trim().toLowerCase();
    const cleanPass = adminPassword.trim();

    const isValidEmail = cleanEmail === 'ayaand2232010@gmail.com' || cleanEmail === 'admin@stxavier.edu' || cleanEmail === 'superadmin';
    const isValidPass = cleanPass === 'ad is batsman' || cleanPass === 'admin123';

    if (isValidEmail && isValidPass) {
      sessionStorage.setItem('superadmin_unlocked', 'true');
      setIsUnlocked(true);
      showToast('Super Admin Master Gateway Unlocked!', 'success');
    } else {
      setLoginError('Invalid Super Admin ID or Password. Check credentials.');
      showToast('Super Admin Authentication Failed!', 'error');
    }
  };

  const handleLockSession = () => {
    sessionStorage.removeItem('superadmin_unlocked');
    setIsUnlocked(false);
    showToast('Super Admin Session Locked Successfully.', 'info');
  };

  // Mock User List for Super Admin Management
  const [userList, setUserList] = useState([
    { id: 'usr-1', name: 'Alexander Wright', email: 'ayaand2232010@gmail.com', role: 'Super Admin', status: 'Active', lastLogin: 'Just now', ip: '192.168.1.10', isMaster: true },
    { id: 'usr-2', name: 'Sister Mary Grace', email: 'principal@stxavier.edu', role: 'School Admin', status: 'Active', lastLogin: '10 mins ago', ip: '192.168.1.14', isMaster: false },
    { id: 'usr-3', name: 'Dr. Eleanor Vance', email: 'vance@stxavier.edu', role: 'Principal', status: 'Active', lastLogin: '1 hour ago', ip: '192.168.1.22', isMaster: false },
    { id: 'usr-4', name: 'Prof. Robert Langdon', email: 'teacher@stxavier.edu', role: 'Teacher', status: 'Active', lastLogin: '3 hours ago', ip: '192.168.1.45', isMaster: false },
    { id: 'usr-5', name: 'Vikram Mehta', email: 'accountant@stxavier.edu', role: 'Accountant', status: 'Active', lastLogin: 'Yesterday', ip: '192.168.1.88', isMaster: false },
    { id: 'usr-6', name: 'Aarav Patel', email: 'student@stxavier.edu', role: 'Student', status: 'Inactive', lastLogin: '3 days ago', ip: '172.16.0.12', isMaster: false },
  ]);

  // Mock Branches
  const [branches, setBranches] = useState([
    { id: 'b-1', name: 'St. Xavier Main Campus', code: 'SX-MAIN', address: '123 Education Lane, Central City', students: 1482, staff: 96, status: 'Active', license: 'Enterprise Unlimited' },
    { id: 'b-2', name: 'St. Xavier North Wing Branch', code: 'SX-NORTH', address: '45 Tech Park Road, North Sector', students: 850, staff: 52, status: 'Active', license: 'Standard ERP' },
    { id: 'b-3', name: 'St. Xavier International Academy', code: 'SX-INTL', address: '88 Global Heights Avenue', students: 620, staff: 40, status: 'Active', license: 'Enterprise Unlimited' },
  ]);

  // Security Logs
  const [auditLogs, setAuditLogs] = useState([
    { id: 'log-101', timestamp: new Date(Date.now() - 1000 * 60 * 2).toLocaleTimeString(), level: 'CRITICAL', user: 'ayaand2232010@gmail.com', action: 'Super Admin authenticated with Master Key', ip: '127.0.0.1' },
    { id: 'log-102', timestamp: new Date(Date.now() - 1000 * 60 * 15).toLocaleTimeString(), level: 'INFO', user: 'principal@stxavier.edu', action: 'Generated Monthly Fee Report PDF', ip: '192.168.1.14' },
    { id: 'log-103', timestamp: new Date(Date.now() - 1000 * 60 * 45).toLocaleTimeString(), level: 'WARNING', user: 'unknown@test.com', action: 'Failed login attempt - 3 consecutive tries', ip: '203.0.113.195' },
    { id: 'log-104', timestamp: new Date(Date.now() - 1000 * 60 * 120).toLocaleTimeString(), level: 'INFO', user: 'System Auto-Task', action: 'Database backup synchronized successfully', ip: 'Localhost' },
  ]);

  // Handle Action Toggles
  const toggleUserStatus = (id: string) => {
    setUserList(prev => prev.map(u => {
      if (u.id === id) {
        if (u.isMaster) {
          showToast('Cannot deactivate Master Super Admin account!', 'error');
          return u;
        }
        const newStatus = u.status === 'Active' ? 'Inactive' : 'Active';
        showToast(`User ${u.email} status set to ${newStatus}`, 'info');
        return { ...u, status: newStatus };
      }
      return u;
    }));
  };

  const handleDownloadBackup = () => {
    showToast('Triggering full SQL & JSON database backup...', 'info');
    setTimeout(() => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
        school: schoolProfile,
        users: userList,
        branches: branches,
        backupTime: new Date().toISOString(),
        version: 'v4.2-SUPERADMIN-MASTER'
      }));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `ERP_SuperAdmin_Backup_${Date.now()}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast('Master Database Backup downloaded successfully!', 'success');
    }, 800);
  };

  const handleClearCache = () => {
    showToast('Clearing server memory cache and session indexes...', 'info');
    setTimeout(() => {
      showToast('Cache cleared! System performance optimized.', 'success');
    }, 600);
  };

  const filteredUsers = userList.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.email.toLowerCase().includes(userSearch.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  if (!isUnlocked) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 text-white rounded-2xl shadow-2xl border border-slate-800 overflow-hidden">
          {/* Header Banner */}
          <div className="p-6 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border-b border-slate-800 text-center relative">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-rose-600 flex items-center justify-center shadow-lg shadow-rose-900/40 mb-3 border border-amber-400/30">
              <Lock className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-xl font-black tracking-tight text-white flex items-center justify-center gap-2">
              Super Admin Gateway
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Restricted Area • Security Authentication Required
            </p>
          </div>

          {/* Form Content */}
          <form onSubmit={handleAuthenticate} className="p-6 space-y-4">
            {loginError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Super Admin ID / Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="ayaand2232010@gmail.com"
                  required
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Security Passkey / Password
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Enter master password"
                  required
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Credentials Info Box */}
            <div className="p-3 rounded-xl bg-blue-950/50 border border-blue-800/40 text-[11px] space-y-1">
              <div className="flex items-center justify-between text-blue-300 font-bold">
                <span>🔑 Super Admin Passkey Info:</span>
              </div>
              <p className="text-slate-300 font-mono">ID: <span className="text-amber-300">ayaand2232010@gmail.com</span></p>
              <p className="text-slate-300 font-mono">Password: <span className="text-emerald-300">ad is batsman</span></p>
            </div>

            <div className="pt-2 space-y-2">
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 via-rose-600 to-purple-600 text-white font-bold text-sm shadow-lg shadow-purple-900/30 hover:opacity-90 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                Unlock Super Admin Control Center
              </button>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer border border-slate-700"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Cancel & Return to ERP
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        {onNavigate && (
          <button
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors border border-slate-700 shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-blue-400" />
            <span>Back to Main Dashboard</span>
          </button>
        )}

        <button
          onClick={handleLockSession}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 font-bold text-xs transition-colors border border-rose-800 shadow-sm cursor-pointer ml-auto"
        >
          <Lock className="w-4 h-4 text-rose-400" />
          <span>Lock Super Admin Portal</span>
        </button>
      </div>

      {/* Super Admin Executive Top Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white p-6 shadow-xl border border-blue-800/40">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-10">
          <ShieldAlert className="w-96 h-96 text-blue-400" />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-400/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Executive Super Admin Panel
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                ● Master Control Operational
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-3">
              Super Admin Control Center
            </h1>
            <p className="text-xs lg:text-sm text-slate-300 max-w-2xl">
              Centralized administrative dashboard for system monitoring, user access management, multi-branch control, and security overrides.
            </p>
          </div>

          {/* Master Account Info Card */}
          <div className="bg-slate-900/90 backdrop-blur-md p-4 rounded-xl border border-blue-500/30 text-xs space-y-2 min-w-[280px]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-400 font-semibold">Master Admin:</span>
              <span className="font-mono text-emerald-400 font-bold">ayaand2232010@gmail.com</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 font-semibold">Security Pass Key:</span>
              <span className="font-mono text-blue-300 font-bold">ad is batsman</span>
            </div>
            <div className="flex items-center justify-between pt-1 text-[10px]">
              <span className="text-slate-400">Security Clearance:</span>
              <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white font-bold">Level 5 (Full)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800 scrollbar-none">
        <button
          onClick={() => setActiveTab('system')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${
            activeTab === 'system'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Server className="w-4 h-4" />
          System Health & Overrides
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${
            activeTab === 'users'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Users className="w-4 h-4" />
          User Management ({userList.length})
        </button>

        <button
          onClick={() => setActiveTab('branches')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${
            activeTab === 'branches'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Building2 className="w-4 h-4" />
          School Branches & Licenses ({branches.length})
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${
            activeTab === 'security'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Lock className="w-4 h-4" />
          Audit Logs & Security Stream
        </button>

        <button
          onClick={() => setActiveTab('database')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${
            activeTab === 'database'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Database className="w-4 h-4" />
          Database Backup & Recovery
        </button>
      </div>

      {/* TAB 1: SYSTEM HEALTH & OVERRIDES */}
      {activeTab === 'system' && (
        <div className="space-y-6">
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">Server Status</span>
                <div className="text-lg font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mt-0.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  Operational (99.99%)
                </div>
              </div>
              <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">RAM Utilization</span>
                <div className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                  2.4 GB / 8.0 GB
                </div>
                <span className="text-[10px] text-slate-400">Normal workload</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <HardDrive className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">Active DB Pools</span>
                <div className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                  24 / 100
                </div>
                <span className="text-[10px] text-emerald-500 font-bold">12ms Latency</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">Super Admin Key</span>
                <div className="text-xs font-bold text-blue-600 dark:text-blue-400 font-mono mt-1 truncate max-w-[130px]">
                  ayaand2232010@gmail.com
                </div>
                <span className="text-[10px] text-emerald-600 font-extrabold">AUTHENTICATED</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <Key className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Master Operational Switches */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Sliders className="w-4 h-4 text-blue-500" />
              Master System Controls & Overrides
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Power className="w-3.5 h-3.5 text-amber-500" />
                    Maintenance Mode Lock
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Locks non-super-admin users out during system upgrades.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setMaintenanceMode(!maintenanceMode);
                    showToast(`Maintenance mode ${!maintenanceMode ? 'ENABLED' : 'DISABLED'}`, !maintenanceMode ? 'error' : 'success');
                  }}
                  className={`w-12 h-6 rounded-full transition-colors relative p-1 ${maintenanceMode ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                >
                  <span className={`block w-4 h-4 bg-white rounded-full transition-transform ${maintenanceMode ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <UserPlus className="w-3.5 h-3.5 text-blue-500" />
                    Public User Self-Registration
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Allow new students and parents to register self accounts online.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setUserRegistration(!userRegistration);
                    showToast(`Self registration ${!userRegistration ? 'ENABLED' : 'DISABLED'}`, 'info');
                  }}
                  className={`w-12 h-6 rounded-full transition-colors relative p-1 ${userRegistration ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                >
                  <span className={`block w-4 h-4 bg-white rounded-full transition-transform ${userRegistration ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    2-Factor Auth Requirement
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Enforce OTP validation for Admin and Accountant logins.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setTwoFactorAuth(!twoFactorAuth);
                    showToast(`2FA enforcement ${!twoFactorAuth ? 'ENABLED' : 'DISABLED'}`, 'info');
                  }}
                  className={`w-12 h-6 rounded-full transition-colors relative p-1 ${twoFactorAuth ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                >
                  <span className={`block w-4 h-4 bg-white rounded-full transition-transform ${twoFactorAuth ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-purple-500" />
                    API Rate Limiter
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Protect server routes from automated spam and brute-force.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setApiRateLimit(!apiRateLimit);
                    showToast(`Rate limiter ${!apiRateLimit ? 'ENABLED' : 'DISABLED'}`, 'info');
                  }}
                  className={`w-12 h-6 rounded-full transition-colors relative p-1 ${apiRateLimit ? 'bg-purple-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                >
                  <span className={`block w-4 h-4 bg-white rounded-full transition-transform ${apiRateLimit ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>
            </div>

            {/* Emergency Action Buttons */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-3">
              <button
                onClick={handleClearCache}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Clear System Memory Cache
              </button>

              <button
                onClick={handleDownloadBackup}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                Trigger Instant SQL Dump
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: USER MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                User Access & Super Admin Privileges
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage all registered accounts across school roles. Super admin master account is protected.
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              {/* Search Bar */}
              <div className="relative flex-1 sm:flex-initial">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search user or email..."
                  value={userSearch}
                  onChange={e => setUserSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-56"
                />
              </div>

              {/* Role Filter */}
              <select
                value={roleFilter}
                onChange={e => setRoleFilter(e.target.value)}
                className="py-1.5 px-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Roles</option>
                <option value="Super Admin">Super Admin</option>
                <option value="School Admin">School Admin</option>
                <option value="Principal">Principal</option>
                <option value="Teacher">Teacher</option>
                <option value="Accountant">Accountant</option>
                <option value="Student">Student</option>
              </select>
            </div>
          </div>

          {/* User List Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase bg-slate-50/50 dark:bg-slate-800/50">
                  <th className="p-3">User & Email</th>
                  <th className="p-3">Assigned Role</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Last Active</th>
                  <th className="p-3">IP Address</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {filteredUsers.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-3 font-semibold text-slate-900 dark:text-slate-100">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
                          {u.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold flex items-center gap-1.5">
                            {u.name}
                            {u.isMaster && (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-extrabold bg-amber-500 text-slate-950 uppercase">
                                Master
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{u.email}</span>
                        </div>
                      </div>
                    </td>

                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                        u.role === 'Super Admin' ? 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-800' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}>
                        {u.role}
                      </span>
                    </td>

                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold flex items-center gap-1 w-max ${
                        u.status === 'Active' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300' : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                      }`}>
                        {u.status === 'Active' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        {u.status}
                      </span>
                    </td>

                    <td className="p-3 text-slate-500 dark:text-slate-400">{u.lastLogin}</td>
                    <td className="p-3 font-mono text-slate-400">{u.ip}</td>

                    <td className="p-3 text-right">
                      <button
                        onClick={() => toggleUserStatus(u.id)}
                        disabled={u.isMaster}
                        className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${
                          u.isMaster
                            ? 'opacity-40 cursor-not-allowed bg-slate-200 dark:bg-slate-800 text-slate-500'
                            : u.status === 'Active'
                            ? 'bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-950 dark:text-rose-300'
                            : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {u.status === 'Active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: SCHOOL BRANCHES */}
      {activeTab === 'branches' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                Multi-Branch & Institutional Licenses
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage branch profiles, student quotas, and enterprise ERP license allocations.
              </p>
            </div>

            <button
              onClick={() => showToast('New branch provisioning wizard opened', 'info')}
              className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Building2 className="w-3.5 h-3.5" />
              Provision New Branch
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {branches.map(b => (
              <div key={b.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-950 px-1.5 py-0.5 rounded">
                      {b.code}
                    </span>
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">{b.name}</h4>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    ● {b.status}
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{b.address}</p>

                <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Enrolled Students:</span>
                    <span className="font-extrabold text-slate-800 dark:text-slate-200">{b.students}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Active Staff:</span>
                    <span className="font-extrabold text-slate-800 dark:text-slate-200">{b.staff}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] pt-1">
                  <span className="text-slate-400 font-medium">License Tier:</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{b.license}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: AUDIT LOGS */}
      {activeTab === 'security' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-500" />
                Live Security & Audit Stream
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Real-time security log tracking for authentication events, fee alterations, and admin overrides.
              </p>
            </div>

            <button
              onClick={() => showToast('Exporting security audit log to CSV...', 'info')}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV Audit
            </button>
          </div>

          <div className="space-y-2">
            {auditLogs.map(log => (
              <div key={log.id} className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                    log.level === 'CRITICAL' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' :
                    log.level === 'WARNING' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                    'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                  }`}>
                    {log.level}
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{log.action}</p>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">User: {log.user}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-[11px] text-slate-400 font-mono">
                  <span>IP: {log.ip}</span>
                  <span>{log.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: DATABASE BACKUP & RECOVERY */}
      {activeTab === 'database' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-500" />
              Database Engine & Automated Backup System
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Comprehensive relational database engine state, backup triggers, and instant JSON/SQL restore points.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase">Database Architecture</span>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-300">Engine Type:</span>
                  <span className="font-mono font-bold text-blue-600 dark:text-blue-400">PostgreSQL / MySQL Core</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-300">Total Tables:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">16 Relational Tables</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-300">Database Size:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">4.28 MB</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-300">Last Auto-Backup:</span>
                  <span className="font-mono font-bold text-emerald-500">Today, 03:00 AM</span>
                </div>
              </div>

              <button
                onClick={handleDownloadBackup}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-xl transition-colors shadow-md shadow-blue-500/20 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Master Backup File (JSON/SQL)
              </button>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-3">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                Automated Backup Schedule
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Backups are automatically taken every night at 00:00 UTC and archived safely in cloud storage.
              </p>
              <div className="space-y-2 pt-2 text-xs">
                <div className="flex items-center justify-between p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Daily Cloud Backup</span>
                  <span className="text-emerald-500 font-bold">● Active</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Weekly Full SQL Export</span>
                  <span className="text-emerald-500 font-bold">● Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
