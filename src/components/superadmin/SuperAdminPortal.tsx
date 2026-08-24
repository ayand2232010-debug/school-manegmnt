import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ClientSchool } from '../../types';
import {
  ShieldAlert,
  Building2,
  Lock,
  Database,
  Activity,
  Key,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Download,
  Power,
  ShieldCheck,
  Zap,
  HardDrive,
  Eye,
  EyeOff,
  Sparkles,
  UserPlus,
  Trash2,
  Mail,
  Copy,
  ExternalLink,
  IndianRupee,
  TrendingUp,
  School,
  Check,
  Layers,
  BarChart3,
  Server,
  LogOut,
  ArrowRight,
  Pencil,
  X,
  Keyboard,
  Save,
  RotateCcw,
  Sliders,
  Percent,
  Plus
} from 'lucide-react';

interface SuperAdminPortalProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  onLaunchSchoolERP?: (school: ClientSchool) => void;
}

export const SuperAdminPortal: React.FC<SuperAdminPortalProps> = ({ showToast, onLaunchSchoolERP }) => {
  const { user, logout, clientSchools, registerSchool, updateSchool, deleteSchool, toggleSchoolStatus, login } = useAuth();

  const [activeTab, setActiveTab] = useState<'directory' | 'sell_school' | 'financials' | 'system'>('directory');

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Editing School State
  const [editingSchool, setEditingSchool] = useState<ClientSchool | null>(null);

  // Revenue & Monthly Pricing Manager Modal State
  const [isRevenueModalOpen, setIsRevenueModalOpen] = useState(false);
  const [isShortcutsModalOpen, setIsShortcutsModalOpen] = useState(false);
  const [revenueDrafts, setRevenueDrafts] = useState<Record<string, { monthlyFee: number; plan: ClientSchool['plan'] }>>({});

  // Password Visibility Toggle Map
  const [showPassMap, setShowPassMap] = useState<Record<string, boolean>>({});

  // Newly Provisioned School Onboarding Modal
  const [provisionedSchool, setProvisionedSchool] = useState<ClientSchool | null>(null);

  // New School Form State
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    domain: '',
    location: '',
    adminName: '',
    adminEmail: '',
    adminPassword: '',
    plan: 'Enterprise Tier' as 'Enterprise Tier' | 'Premium Tier' | 'Starter Tier',
    monthlyFee: 499,
    studentQuota: 2000,
    validityYears: '2'
  });

  // Initialize or synchronize revenue drafts when modal opens or schools change
  useEffect(() => {
    const drafts: Record<string, { monthlyFee: number; plan: ClientSchool['plan'] }> = {};
    clientSchools.forEach(s => {
      drafts[s.id] = { monthlyFee: s.monthlyFee, plan: s.plan };
    });
    setRevenueDrafts(drafts);
  }, [clientSchools, isRevenueModalOpen]);

  // Global Keyboard Shortcuts for Super Admin Portal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is actively typing in an input/textarea unless it's Escape or Alt-combination
      const target = e.target as HTMLElement;
      const isInputActive = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT';

      // 1. Escape: Close any open modal
      if (e.key === 'Escape') {
        if (isRevenueModalOpen) {
          setIsRevenueModalOpen(false);
          return;
        }
        if (isShortcutsModalOpen) {
          setIsShortcutsModalOpen(false);
          return;
        }
        if (editingSchool) {
          setEditingSchool(null);
          return;
        }
        if (provisionedSchool) {
          setProvisionedSchool(null);
          return;
        }
      }

      // 2. Alt + R: Quick Open/Close Revenue & Monthly Pricing Editor
      if (e.altKey && (e.key === 'r' || e.key === 'R')) {
        e.preventDefault();
        setIsRevenueModalOpen(prev => !prev);
        if (!isRevenueModalOpen) {
          showToast('Opened Revenue & Pricing Manager (Alt+R)', 'info');
        }
        return;
      }

      // 3. Alt + K or ? : Open Keyboard Shortcuts Modal
      if ((e.key === '?' && !isInputActive) || (e.altKey && (e.key === 'k' || e.key === 'K'))) {
        e.preventDefault();
        setIsShortcutsModalOpen(prev => !prev);
        return;
      }

      // 4. Alt + 1, Alt + 2, Alt + 3, Alt + 4: Tab Switching
      if (e.altKey && e.key === '1') {
        e.preventDefault();
        setActiveTab('directory');
        showToast('Switched to Client Directory (Alt+1)', 'info');
        return;
      }
      if (e.altKey && e.key === '2') {
        e.preventDefault();
        setActiveTab('sell_school');
        showToast('Switched to Sell New School (Alt+2)', 'info');
        return;
      }
      if (e.altKey && e.key === '3') {
        e.preventDefault();
        setActiveTab('financials');
        showToast('Switched to Financials & Revenue Ledger (Alt+3)', 'info');
        return;
      }
      if (e.altKey && e.key === '4') {
        e.preventDefault();
        setActiveTab('system');
        showToast('Switched to System & Cloud Backups (Alt+4)', 'info');
        return;
      }

      // 5. Alt + N: Quick New School Form
      if (e.altKey && (e.key === 'n' || e.key === 'N')) {
        e.preventDefault();
        setActiveTab('sell_school');
        showToast('Create New School Client (Alt+N)', 'info');
        return;
      }

      // 6. Alt + F or / (when not typing): Focus Search
      if ((e.altKey && (e.key === 'f' || e.key === 'F')) || (e.key === '/' && !isInputActive)) {
        e.preventDefault();
        setActiveTab('directory');
        setTimeout(() => {
          searchInputRef.current?.focus();
          searchInputRef.current?.select();
        }, 50);
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRevenueModalOpen, isShortcutsModalOpen, editingSchool, provisionedSchool, showToast]);

  const togglePasswordVisibility = (id: string) => {
    setShowPassMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard!`, 'success');
  };

  const handlePlanChange = (plan: 'Enterprise Tier' | 'Premium Tier' | 'Starter Tier') => {
    let fee = 499;
    let quota = 2000;
    if (plan === 'Premium Tier') {
      fee = 299;
      quota = 1000;
    } else if (plan === 'Starter Tier') {
      fee = 149;
      quota = 500;
    }
    setFormData(prev => ({ ...prev, plan, monthlyFee: fee, studentQuota: quota }));
  };

  // Batch / Quick Save Revenue Drafts
  const handleSaveAllRevenuePricing = () => {
    let updatedCount = 0;
    (Object.entries(revenueDrafts) as [string, { monthlyFee: number; plan: ClientSchool['plan'] }][]).forEach(([schoolId, draft]) => {
      const original = clientSchools.find(s => s.id === schoolId);
      if (original && (original.monthlyFee !== draft.monthlyFee || original.plan !== draft.plan)) {
        updateSchool(schoolId, {
          monthlyFee: Number(draft.monthlyFee) || 0,
          plan: draft.plan
        });
        updatedCount++;
      }
    });

    showToast(`Updated monthly pricing for ${updatedCount} school(s) successfully!`, 'success');
    setIsRevenueModalOpen(false);
  };

  const handleApplyPresetTierRates = () => {
    const updatedDrafts: Record<string, { monthlyFee: number; plan: ClientSchool['plan'] }> = {};
    clientSchools.forEach(s => {
      let fee = 499;
      if (s.plan === 'Premium Tier') fee = 299;
      if (s.plan === 'Starter Tier') fee = 149;
      updatedDrafts[s.id] = { monthlyFee: fee, plan: s.plan };
    });
    setRevenueDrafts(updatedDrafts);
    showToast('Applied standard plan tier monthly rates to all drafts!', 'info');
  };

  const handleSellSchoolSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.adminEmail || !formData.adminPassword) {
      showToast('Please fill in all required fields (School Name, Admin Email & Password)', 'error');
      return;
    }

    const calculatedExpiry = new Date();
    calculatedExpiry.setFullYear(calculatedExpiry.getFullYear() + parseInt(formData.validityYears));

    const newSchool = registerSchool({
      name: formData.name,
      code: formData.code || `SCH-${Math.floor(100 + Math.random() * 900)}`,
      domain: formData.domain || `${formData.name.toLowerCase().replace(/[^a-z0-9]/g, '')}.edu`,
      adminName: formData.adminName || 'School Principal',
      adminEmail: formData.adminEmail.trim().toLowerCase(),
      adminPassword: formData.adminPassword.trim(),
      plan: formData.plan,
      monthlyFee: formData.monthlyFee,
      studentQuota: formData.studentQuota,
      enrolledStudents: Math.floor(formData.studentQuota * 0.4),
      status: 'Active',
      expiryDate: calculatedExpiry.toISOString().split('T')[0],
      location: formData.location || 'India'
    });

    setProvisionedSchool(newSchool);
    showToast(`Successfully registered & sold license to ${newSchool.name}!`, 'success');

    // Reset Form
    setFormData({
      name: '',
      code: '',
      domain: '',
      location: '',
      adminName: '',
      adminEmail: '',
      adminPassword: '',
      plan: 'Enterprise Tier',
      monthlyFee: 499,
      studentQuota: 2000,
      validityYears: '2'
    });
  };

  const handleLaunchSchool = (school: ClientSchool) => {
    const success = login(school.adminEmail, 'School Admin', school.adminPassword);
    if (success) {
      showToast(`Switched into ${school.name} ERP as School Admin!`, 'success');
      if (onLaunchSchoolERP) {
        onLaunchSchoolERP(school);
      }
    } else {
      showToast(`Could not launch ${school.name}. School might be suspended.`, 'error');
    }
  };

  // Metrics Calculations
  const totalMRR = clientSchools.reduce((sum, s) => sum + (s.status === 'Active' ? s.monthlyFee : 0), 0);
  const activeSchoolsCount = clientSchools.filter(s => s.status === 'Active').length;
  const totalStudents = clientSchools.reduce((sum, s) => sum + s.enrolledStudents, 0);

  const filteredSchools = clientSchools.filter(school => {
    const matchesSearch = school.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          school.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          school.adminEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          school.domain.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || school.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col font-sans select-none">
      {/* SaaS Master Header */}
      <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-xl border-b border-slate-800 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-600 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-900/30 border border-amber-400/30">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-black text-white tracking-tight">
                SchoolOS SaaS Master Portal
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-bold uppercase tracking-widest">
                Global Super Admin
              </span>
            </div>
            <p className="text-[11px] text-slate-400 flex items-center gap-2">
              <span>Client Licensing & Multi-School Provisioning Engine</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 font-mono text-[10px]">ALL SYSTEMS OPERATIONAL</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Revenue Pricing Shortcut Button */}
          <button
            onClick={() => setIsRevenueModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition-all cursor-pointer shadow-lg shadow-emerald-950/40 active:scale-95"
            title="Edit School Prices & Monthly Revenue (Shortcut: Alt + R)"
          >
            <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Edit Revenue</span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-600/40 text-[10px] font-mono text-emerald-300">
              Alt+R
            </span>
          </button>

          {/* Keyboard Shortcuts Help Button */}
          <button
            onClick={() => setIsShortcutsModalOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold transition-all cursor-pointer"
            title="View All Keyboard Shortcuts (Shortcut: ? or Alt + K)"
          >
            <Keyboard className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline">Shortcuts</span>
            <span className="px-1 py-0.5 rounded bg-slate-900 text-[10px] font-mono text-slate-400">?</span>
          </button>

          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-300">
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-mono text-white">{user.email}</span>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold transition-all cursor-pointer"
            title="Sign Out of Master Control Portal"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout SaaS</span>
          </button>
        </div>
      </header>

      {/* Main SaaS Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* KPI Analytics Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950/80 border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
              <span>Total Client Schools Sold</span>
              <Building2 className="w-4 h-4 text-indigo-400" />
            </div>
            <p className="text-2xl font-black text-white mt-2 font-mono">
              {clientSchools.length} <span className="text-xs text-emerald-400 font-normal">({activeSchoolsCount} Active)</span>
            </p>
            <p className="text-[11px] text-indigo-300 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-emerald-400" /> Multi-tenant School Licenses
            </p>
          </div>

          {/* MRR Card with Quick Edit Revenue Trigger */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-emerald-950/80 border border-slate-800 shadow-xl relative overflow-hidden group">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
              <span>Monthly Recurring Revenue (MRR)</span>
              <button
                onClick={() => setIsRevenueModalOpen(true)}
                className="p-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 transition-all cursor-pointer"
                title="Quick Edit Monthly Revenue Prices (Alt+R)"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex items-baseline justify-between mt-2">
              <p className="text-2xl font-black text-emerald-400 font-mono">
                ₹{totalMRR.toLocaleString()} <span className="text-xs text-slate-400 font-normal">/ mo</span>
              </p>
              <button
                onClick={() => setIsRevenueModalOpen(true)}
                className="text-[10px] text-emerald-400 hover:text-emerald-300 font-bold underline underline-offset-2 cursor-pointer"
              >
                Edit Prices
              </button>
            </div>
            <p className="text-[11px] text-emerald-300 mt-1">
              Annualized Run Rate: ₹{ (totalMRR * 12).toLocaleString() }
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-purple-950/80 border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
              <span>Total Student Seats Sold</span>
              <School className="w-4 h-4 text-purple-400" />
            </div>
            <p className="text-2xl font-black text-white mt-2 font-mono">
              {totalStudents.toLocaleString()} <span className="text-xs text-purple-300 font-normal">Enrolled</span>
            </p>
            <p className="text-[11px] text-purple-300 mt-1">
              Active Cloud Instances: 100%
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-amber-950/80 border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
              <span>Super Admin Master Passkey</span>
              <Lock className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-sm font-bold text-amber-300 mt-2 font-mono truncate">
              ayaand2232010@gmail.com
            </p>
            <p className="text-[11px] text-slate-400 mt-1 font-mono">
              Pass: <span className="text-emerald-300">ad is batsman</span>
            </p>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('directory')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'directory'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Client Schools Directory ({clientSchools.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('sell_school')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'sell_school'
                ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-white shadow-lg shadow-rose-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-amber-500/30 text-amber-300'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
            <span>➕ Sell License & Provision New School</span>
          </button>

          <button
            onClick={() => setActiveTab('financials')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'financials'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <IndianRupee className="w-4 h-4" />
            <span>SaaS Financials & MRR Ledger</span>
          </button>

          <button
            onClick={() => setActiveTab('system')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'system'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Server className="w-4 h-4" />
            <span>Global Cloud & Backups</span>
          </button>
        </div>

        {/* TAB 1: CLIENT SCHOOLS DIRECTORY */}
        {activeTab === 'directory' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by school name, code, email, domain..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <span className="text-xs text-slate-400 font-bold">Status:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-white outline-none"
                >
                  <option value="All">All Schools</option>
                  <option value="Active">Active Only</option>
                  <option value="Suspended">Suspended Only</option>
                </select>

                <button
                  onClick={() => setActiveTab('sell_school')}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-rose-600 hover:opacity-90 text-white text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5 shrink-0"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Sell New School</span>
                </button>
              </div>
            </div>

            {/* Client Schools List */}
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-800">
                    <tr>
                      <th className="p-4">Client School Name & Code</th>
                      <th className="p-4">Admin Login ID (Email)</th>
                      <th className="p-4">Assigned Passkey</th>
                      <th className="p-4">Subscription Plan</th>
                      <th className="p-4">Quota / Enrolled</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions / Launch ERP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-medium">
                    {filteredSchools.map((school) => (
                      <tr key={school.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="p-4">
                          <div>
                            <p className="font-bold text-white text-sm flex items-center gap-1.5">
                              {school.name}
                            </p>
                            <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                              Code: <span className="text-blue-400">{school.code}</span> • Domain: <span className="text-slate-300">{school.domain}</span>
                            </p>
                          </div>
                        </td>

                        <td className="p-4">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-emerald-300 font-bold bg-emerald-950/50 px-2 py-1 rounded border border-emerald-800/50">
                              {school.adminEmail}
                            </span>
                            <button
                              onClick={() => copyToClipboard(school.adminEmail, 'School Admin Email')}
                              className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
                              title="Copy Email ID"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>

                        <td className="p-4">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-amber-300 font-bold bg-slate-950 px-2 py-1 rounded border border-slate-800">
                              {showPassMap[school.id] ? school.adminPassword : '••••••••'}
                            </span>
                            <button
                              onClick={() => togglePasswordVisibility(school.id)}
                              className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded"
                              title="Toggle Password Visibility"
                            >
                              {showPassMap[school.id] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            </button>
                            <button
                              onClick={() => copyToClipboard(school.adminPassword, 'School Passkey')}
                              className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded"
                              title="Copy Passkey"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>

                        <td className="p-4">
                          <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            school.plan === 'Enterprise Tier'
                              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                              : school.plan === 'Premium Tier'
                              ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          }`}>
                            {school.plan} (₹{school.monthlyFee}/mo)
                          </span>
                        </td>

                        <td className="p-4 font-mono text-slate-300">
                          {school.enrolledStudents} / <span className="text-slate-400">{school.studentQuota}</span>
                        </td>

                        <td className="p-4">
                          <button
                            onClick={() => {
                              toggleSchoolStatus(school.id);
                              showToast(
                                school.status === 'Active'
                                  ? `${school.name} suspended/deactivated.`
                                  : `${school.name} activated successfully.`,
                                school.status === 'Active' ? 'warning' : 'success'
                              );
                            }}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                              school.status === 'Active'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                                : 'bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30'
                            }`}
                            title="Click to Activate / Deactivate School"
                          >
                            {school.status === 'Active' ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <XCircle className="w-3 h-3 text-rose-400" />}
                            <span>{school.status}</span>
                          </button>
                        </td>

                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {/* Launch ERP */}
                            <button
                              onClick={() => handleLaunchSchool(school)}
                              className="px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md flex items-center gap-1 transition-all cursor-pointer active:scale-95"
                              title="Launch ERP application for this school"
                            >
                              <span>Launch</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>

                            {/* Edit School */}
                            <button
                              onClick={() => setEditingSchool({ ...school })}
                              className="px-2.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                              title="Edit School Details & Passwords"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>

                            {/* Deactivate/Activate Quick Toggle Button */}
                            <button
                              onClick={() => {
                                toggleSchoolStatus(school.id);
                                showToast(
                                  school.status === 'Active'
                                    ? `Deactivated ${school.name}`
                                    : `Activated ${school.name}`,
                                  school.status === 'Active' ? 'warning' : 'success'
                                );
                              }}
                              className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
                                school.status === 'Active'
                                  ? 'bg-amber-950/60 hover:bg-amber-900/80 text-amber-300 border-amber-800/80'
                                  : 'bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 border-emerald-800/80'
                              }`}
                              title={school.status === 'Active' ? 'Deactivate / Suspend School' : 'Activate School'}
                            >
                              <Power className="w-3.5 h-3.5" />
                            </button>

                            {/* Delete School */}
                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to permanently delete and cancel license for ${school.name}?`)) {
                                  deleteSchool(school.id);
                                  showToast(`Deleted ${school.name} license permanently.`, 'info');
                                }
                              }}
                              className="p-1.5 rounded-xl bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-300 border border-slate-700 transition-colors cursor-pointer"
                              title="Delete School License"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredSchools.length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-500 text-xs">
                          No client schools found matching filter criteria.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SELL & PROVISION NEW SCHOOL FORM */}
        {activeTab === 'sell_school' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-slate-900/90 rounded-2xl p-6 border border-slate-800 shadow-2xl space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Onboard New Institution License</span>
                </div>
                <h2 className="text-xl font-black text-white">Sell & Create New School Client</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Assign unique School Admin ID and Password. The new school can instantly log in to their dedicated ERP dashboard.
                </p>
              </div>

              <form onSubmit={handleSellSchoolSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">School / Academy Full Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Bloomfield World Academy"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 outline-none focus:border-blue-500"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">School Code / Subdomain</label>
                    <input
                      type="text"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="e.g. BWA-05"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Location / City</label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. Mumbai, India"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">License Duration</label>
                    <select
                      value={formData.validityYears}
                      onChange={(e) => setFormData({ ...formData, validityYears: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white outline-none"
                    >
                      <option value="1">1 Year Subscription</option>
                      <option value="2">2 Years Enterprise Deal</option>
                      <option value="5">5 Years Institutional License</option>
                    </select>
                  </div>
                </div>

                {/* Plan Selection */}
                <div className="space-y-2 pt-2">
                  <label className="text-xs font-bold text-slate-300">Select SaaS Package Plan Tier</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { name: 'Enterprise Tier', fee: 499, quota: 2000, color: 'border-purple-500 bg-purple-950/30' },
                      { name: 'Premium Tier', fee: 299, quota: 1000, color: 'border-blue-500 bg-blue-950/30' },
                      { name: 'Starter Tier', fee: 149, quota: 500, color: 'border-emerald-500 bg-emerald-950/30' },
                    ].map((planItem) => (
                      <button
                        key={planItem.name}
                        type="button"
                        onClick={() => handlePlanChange(planItem.name as any)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          formData.plan === planItem.name
                            ? `${planItem.color} ring-2 ring-amber-400`
                            : 'border-slate-800 bg-slate-800/40 hover:bg-slate-800'
                        }`}
                      >
                        <p className="text-xs font-bold text-white">{planItem.name}</p>
                        <p className="text-sm font-black text-amber-300 mt-0.5">₹{planItem.fee}/mo</p>
                        <p className="text-[10px] text-slate-400 mt-1">{planItem.quota} Student Quota</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Credentials Assignment Box */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 border border-blue-800/60 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-blue-300">
                    <span className="flex items-center gap-1.5">
                      <Key className="w-4 h-4 text-amber-400" />
                      Create New School Admin Login Credentials
                    </span>
                    <span className="text-[10px] text-slate-400 font-normal">Send these to School Principal</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-300">Admin Email ID (Username) *</label>
                      <input
                        type="email"
                        value={formData.adminEmail}
                        onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                        placeholder="e.g. admin@bloomfield.edu"
                        className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-emerald-300 placeholder-slate-600 outline-none focus:border-emerald-500"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-300">Assigned Password / Passkey *</label>
                      <input
                        type="text"
                        value={formData.adminPassword}
                        onChange={(e) => setFormData({ ...formData, adminPassword: e.target.value })}
                        placeholder="e.g. bloomfield2026"
                        className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-amber-300 placeholder-slate-600 outline-none focus:border-amber-500"
                        required
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-amber-500 via-rose-600 to-purple-600 hover:opacity-90 text-white font-bold text-xs rounded-xl shadow-xl shadow-rose-900/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Sell License & Generate School Credentials</span>
                </button>
              </form>
            </div>

            {/* Right Side Onboarding Card */}
            <div className="lg:col-span-5 space-y-4">
              {provisionedSchool ? (
                <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 p-6 rounded-2xl border border-indigo-500/50 shadow-2xl space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between border-b border-indigo-800/60 pb-3">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" /> LICENSE ISSUED
                    </span>
                    <span className="text-xs font-mono text-indigo-300">ID: {provisionedSchool.id}</span>
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-white">{provisionedSchool.name}</h3>
                    <p className="text-xs text-slate-300">Domain: {provisionedSchool.domain}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs font-mono">
                    <p className="text-slate-400 text-[11px] uppercase font-bold text-amber-400">School Admin Login Credentials:</p>
                    <div className="flex items-center justify-between text-emerald-300">
                      <span>ID: {provisionedSchool.adminEmail}</span>
                      <button
                        onClick={() => copyToClipboard(provisionedSchool.adminEmail, 'Admin Email')}
                        className="text-slate-400 hover:text-white"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between text-amber-300">
                      <span>Pass: {provisionedSchool.adminPassword}</span>
                      <button
                        onClick={() => copyToClipboard(provisionedSchool.adminPassword, 'Passkey')}
                        className="text-slate-400 hover:text-white"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <button
                      onClick={() => handleLaunchSchool(provisionedSchool)}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
                    >
                      <span>🚀 Direct Launch ERP as this School Admin</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        const credentialsText = `🏫 Welcome to ${provisionedSchool.name} ERP!\n\nYour School Admin Credentials:\nLogin Email: ${provisionedSchool.adminEmail}\nPassword: ${provisionedSchool.adminPassword}\nPlan: ${provisionedSchool.plan}\nValidity: ${provisionedSchool.expiryDate}`;
                        copyToClipboard(credentialsText, 'Full School Credentials Pack');
                      }}
                      className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 flex items-center justify-center gap-1.5"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Full Credentials Pack to Share</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800/80 text-center space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-white">Ready for Client Onboarding</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    When you sell a license and submit the form on the left, the generated School Admin login credentials and direct ERP launch button will appear here.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: FINANCIALS & REVENUE */}
        {activeTab === 'financials' && (
          <div className="space-y-6">
            {/* Top Revenue Summary Card */}
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 shadow-2xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <IndianRupee className="w-5 h-5 text-emerald-400" />
                    SaaS Revenue Ledger & Subscription Contracts
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Real-time multi-tenant licensing cashflow, monthly subscription billing, and contract value tracking.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsRevenueModalOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:opacity-90 text-white text-xs font-bold shadow-lg shadow-emerald-950/50 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Quick Revenue & Pricing Manager</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-900/70 border border-emerald-400/30 text-[10px] font-mono">
                      Alt+R
                    </span>
                  </button>
                </div>
              </div>

              {/* KPI metrics in Financials */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <p className="text-xs text-slate-400 font-bold">Total Monthly Recurring Revenue</p>
                  <p className="text-2xl font-black text-emerald-400 mt-1 font-mono">₹{totalMRR.toLocaleString()} <span className="text-xs font-normal text-slate-400">/ mo</span></p>
                  <p className="text-[10px] text-emerald-300/80 mt-0.5">{activeSchoolsCount} Active paying institutions</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <p className="text-xs text-slate-400 font-bold">Average Revenue Per School (ARPU)</p>
                  <p className="text-2xl font-black text-blue-400 mt-1 font-mono">₹{Math.round(totalMRR / (activeSchoolsCount || 1))} <span className="text-xs font-normal text-slate-400">/ mo</span></p>
                  <p className="text-[10px] text-blue-300/80 mt-0.5">Blended across all client tiers</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <p className="text-xs text-slate-400 font-bold">Annual Contract Value (ACV Run Rate)</p>
                  <p className="text-2xl font-black text-purple-400 mt-1 font-mono">₹{(totalMRR * 12).toLocaleString()}</p>
                  <p className="text-[10px] text-purple-300/80 mt-0.5">Projected 12-month recurring cashflow</p>
                </div>
              </div>
            </div>

            {/* School by School Revenue & Price Editor Table */}
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden space-y-4 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    Institutional Pricing & Monthly Billing Registry
                  </h4>
                  <p className="text-xs text-slate-400">
                    Directly modify the monthly licensing fee or plan tier for individual client schools.
                  </p>
                </div>

                <button
                  onClick={handleApplyPresetTierRates}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 flex items-center gap-1.5 cursor-pointer transition-colors"
                  title="Reset prices to Standard Tier Pricing (Enterprise: ₹499, Premium: ₹299, Starter: ₹149)"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                  <span>Apply Default Tier Pricing</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-800">
                    <tr>
                      <th className="p-3.5">School / Academy</th>
                      <th className="p-3.5">Plan Tier</th>
                      <th className="p-3.5">Monthly Fee (₹)</th>
                      <th className="p-3.5">Annual Value</th>
                      <th className="p-3.5">Quota Seats</th>
                      <th className="p-3.5">License Expiry</th>
                      <th className="p-3.5 text-right">Quick Edit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-medium">
                    {clientSchools.map((school) => {
                      const currentFee = school.monthlyFee;
                      return (
                        <tr key={school.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="p-3.5">
                            <p className="font-bold text-white">{school.name}</p>
                            <p className="text-[11px] text-slate-400 font-mono">{school.code} • {school.location}</p>
                          </td>
                          <td className="p-3.5">
                            <span className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-bold ${
                              school.plan === 'Enterprise Tier'
                                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                : school.plan === 'Premium Tier'
                                ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            }`}>
                              {school.plan}
                            </span>
                          </td>
                          <td className="p-3.5">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono text-sm font-bold text-emerald-400">₹{currentFee}</span>
                              <span className="text-[10px] text-slate-500">/mo</span>
                            </div>
                          </td>
                          <td className="p-3.5 font-mono text-purple-300 font-semibold">
                            ₹{currentFee * 12} / yr
                          </td>
                          <td className="p-3.5 font-mono text-slate-300">
                            {school.enrolledStudents} / {school.studentQuota}
                          </td>
                          <td className="p-3.5 font-mono text-slate-400 text-[11px]">
                            {school.expiryDate}
                          </td>
                          <td className="p-3.5 text-right">
                            <button
                              onClick={() => {
                                setEditingSchool({ ...school });
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold inline-flex items-center gap-1 transition-all cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                              <span>Edit Pricing</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SYSTEM & CLOUD BACKUPS */}
        {activeTab === 'system' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 shadow-2xl space-y-4">
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <Server className="w-5 h-5 text-indigo-400" />
                Global Multi-Tenant Database & Backups
              </h3>
              <p className="text-xs text-slate-400">
                Manage global server nodes, export full institutional data dumps, or execute master security diagnostics.
              </p>

              <div className="pt-4 flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(clientSchools, null, 2));
                    const downloadAnchor = document.createElement('a');
                    downloadAnchor.setAttribute("href", dataStr);
                    downloadAnchor.setAttribute("download", `schoolos_master_database_${Date.now()}.json`);
                    document.body.appendChild(downloadAnchor);
                    downloadAnchor.click();
                    downloadAnchor.remove();
                    showToast('Master Database Backup downloaded successfully!', 'success');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Full SaaS Database Backup (.JSON)</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* REVENUE & MONTHLY PRICING MANAGER MODAL (Triggered via Alt + R) */}
      {isRevenueModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-3xl rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 my-8 relative text-slate-100">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <IndianRupee className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-black text-white">Revenue & Monthly Pricing Manager</h3>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold">
                      Alt + R
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Edit monthly fees, plan tiers, or apply mass rate adjustments across all institutional clients.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsRevenueModalOpen(false)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors"
                title="Close (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Live Projected Calculations */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <div>
                <p className="text-[11px] text-slate-400 font-bold">Calculated Draft MRR</p>
                <p className="text-xl font-mono font-black text-emerald-400">
                  ₹
                  {(Object.values(revenueDrafts) as { monthlyFee: number; plan: ClientSchool['plan'] }[])
                    .reduce((sum, d) => sum + (Number(d.monthlyFee) || 0), 0)
                    .toLocaleString()}{' '}
                  <span className="text-xs text-slate-400 font-normal">/ mo</span>
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400 font-bold">Draft Annual Run Rate</p>
                <p className="text-xl font-mono font-black text-purple-400">
                  ₹
                  {(
                    (Object.values(revenueDrafts) as { monthlyFee: number; plan: ClientSchool['plan'] }[]).reduce(
                      (sum, d) => sum + (Number(d.monthlyFee) || 0),
                      0
                    ) * 12
                  ).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center sm:justify-end gap-2">
                <button
                  type="button"
                  onClick={handleApplyPresetTierRates}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                  <span>Reset to Tier Standards</span>
                </button>
              </div>
            </div>

            {/* School Pricing List Form */}
            <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
              {clientSchools.map((school) => {
                const draft = revenueDrafts[school.id] || { monthlyFee: school.monthlyFee, plan: school.plan };
                return (
                  <div
                    key={school.id}
                    className="p-4 rounded-2xl bg-slate-800/60 border border-slate-750 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-600 transition-all"
                  >
                    <div className="sm:w-1/3">
                      <p className="text-xs font-bold text-white">{school.name}</p>
                      <p className="text-[11px] text-slate-400 font-mono">
                        Code: {school.code} • Status:{' '}
                        <span className={school.status === 'Active' ? 'text-emerald-400' : 'text-rose-400'}>
                          {school.status}
                        </span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 sm:w-2/3 justify-end">
                      {/* Plan Tier Select */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Plan Tier</label>
                        <select
                          value={draft.plan}
                          onChange={(e) => {
                            const newPlan = e.target.value as ClientSchool['plan'];
                            let suggestedFee = draft.monthlyFee;
                            if (newPlan === 'Enterprise Tier') suggestedFee = 499;
                            if (newPlan === 'Premium Tier') suggestedFee = 299;
                            if (newPlan === 'Starter Tier') suggestedFee = 149;
                            setRevenueDrafts((prev) => ({
                              ...prev,
                              [school.id]: { plan: newPlan, monthlyFee: suggestedFee }
                            }));
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-medium outline-none focus:border-emerald-500"
                        >
                          <option value="Enterprise Tier">Enterprise (₹499/mo)</option>
                          <option value="Premium Tier">Premium (₹299/mo)</option>
                          <option value="Starter Tier">Starter (₹149/mo)</option>
                        </select>
                      </div>

                      {/* Monthly Fee Input (₹) */}
                      <div className="space-y-1 w-28">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Monthly Price (₹)</label>
                        <div className="relative">
                          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-mono text-emerald-400 font-bold">
                            ₹
                          </span>
                          <input
                            type="number"
                            value={draft.monthlyFee}
                            onChange={(e) => {
                              const val = Number(e.target.value) || 0;
                              setRevenueDrafts((prev) => ({
                                ...prev,
                                [school.id]: { ...prev[school.id], monthlyFee: val }
                              }));
                            }}
                            className="w-full pl-6 pr-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-emerald-300 font-bold outline-none focus:border-emerald-500"
                          />
                        </div>
                      </div>

                      {/* Quick +10% / -10% buttons */}
                      <div className="flex items-end gap-1 pb-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            setRevenueDrafts((prev) => ({
                              ...prev,
                              [school.id]: {
                                ...prev[school.id],
                                monthlyFee: Math.round((prev[school.id]?.monthlyFee || 0) * 1.1)
                              }
                            }));
                          }}
                          className="px-2 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 text-[10px] font-bold cursor-pointer"
                          title="Increase price by 10%"
                        >
                          +10%
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setRevenueDrafts((prev) => ({
                              ...prev,
                              [school.id]: {
                                ...prev[school.id],
                                monthlyFee: Math.round((prev[school.id]?.monthlyFee || 0) * 0.9)
                              }
                            }));
                          }}
                          className="px-2 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 text-[10px] font-bold cursor-pointer"
                          title="Discount price by 10%"
                        >
                          -10%
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="text-xs text-slate-400">
                Tip: Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] text-white">Esc</kbd> to exit without saving.
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsRevenueModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleSaveAllRevenuePricing}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:opacity-90 text-white text-xs font-bold shadow-lg shadow-emerald-950/50 flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save All Pricing Changes</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* KEYBOARD SHORTCUTS CHEAT SHEET MODAL (Triggered via ? or Alt + K) */}
      {isShortcutsModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-3xl p-6 shadow-2xl space-y-5 my-8 text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5 text-amber-400">
                <Keyboard className="w-5 h-5" />
                <h3 className="font-black text-base text-white">Super Admin Keyboard Shortcuts</h3>
              </div>
              <button
                onClick={() => setIsShortcutsModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Edit Revenue & Monthly Prices Manager</span>
                <div className="flex items-center gap-1">
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-emerald-400">Alt</kbd>
                  <span className="text-slate-500">+</span>
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-emerald-400">R</kbd>
                </div>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Switch to Client Schools Directory</span>
                <div className="flex items-center gap-1">
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-blue-400">Alt</kbd>
                  <span className="text-slate-500">+</span>
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-blue-400">1</kbd>
                </div>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Switch to Sell License & Provision School</span>
                <div className="flex items-center gap-1">
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-amber-400">Alt</kbd>
                  <span className="text-slate-500">+</span>
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-amber-400">2</kbd>
                </div>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Switch to SaaS Financials & MRR Ledger</span>
                <div className="flex items-center gap-1">
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-emerald-400">Alt</kbd>
                  <span className="text-slate-500">+</span>
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-emerald-400">3</kbd>
                </div>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Switch to Global Database & Backups</span>
                <div className="flex items-center gap-1">
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-indigo-400">Alt</kbd>
                  <span className="text-slate-500">+</span>
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-indigo-400">4</kbd>
                </div>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Quick Search Schools</span>
                <div className="flex items-center gap-1">
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-white">Alt</kbd>
                  <span className="text-slate-500">+</span>
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-white">F</kbd>
                  <span className="text-slate-500 text-[10px] mx-1">or</span>
                  <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-white">/</kbd>
                </div>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Close Open Modal / Dialog</span>
                <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-rose-400">Esc</kbd>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setIsShortcutsModalOpen(false)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT SCHOOL MODAL */}
      {editingSchool && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-3xl p-6 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  <Pencil className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">Edit Client School Details</h3>
                  <p className="text-xs text-slate-400">ID: {editingSchool.id} • Code: {editingSchool.code}</p>
                </div>
              </div>
              <button
                onClick={() => setEditingSchool(null)}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateSchool(editingSchool.id, editingSchool);
                showToast(`Successfully updated details for ${editingSchool.name}`, 'success');
                setEditingSchool(null);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">School Name</label>
                  <input
                    type="text"
                    value={editingSchool.name}
                    onChange={(e) => setEditingSchool({ ...editingSchool, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">School Code</label>
                  <input
                    type="text"
                    value={editingSchool.code}
                    onChange={(e) => setEditingSchool({ ...editingSchool, code: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white outline-none focus:border-amber-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">Domain Name</label>
                  <input
                    type="text"
                    value={editingSchool.domain}
                    onChange={(e) => setEditingSchool({ ...editingSchool, domain: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">Location</label>
                  <input
                    type="text"
                    value={editingSchool.location}
                    onChange={(e) => setEditingSchool({ ...editingSchool, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <p className="text-xs font-bold text-amber-400">School Admin Login Credentials</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">Admin Email ID (Login ID)</label>
                    <input
                      type="email"
                      value={editingSchool.adminEmail}
                      onChange={(e) => setEditingSchool({ ...editingSchool, adminEmail: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-emerald-300 outline-none focus:border-emerald-500"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">Admin Password</label>
                    <input
                      type="text"
                      value={editingSchool.adminPassword}
                      onChange={(e) => setEditingSchool({ ...editingSchool, adminPassword: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-amber-300 outline-none focus:border-amber-500"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">Plan Tier</label>
                  <select
                    value={editingSchool.plan}
                    onChange={(e) => setEditingSchool({ ...editingSchool, plan: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white outline-none"
                  >
                    <option value="Enterprise Tier">Enterprise Tier</option>
                    <option value="Premium Tier">Premium Tier</option>
                    <option value="Starter Tier">Starter Tier</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">Monthly Fee (₹)</label>
                  <input
                    type="number"
                    value={editingSchool.monthlyFee}
                    onChange={(e) => setEditingSchool({ ...editingSchool, monthlyFee: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono text-white outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">Student Quota</label>
                  <input
                    type="number"
                    value={editingSchool.studentQuota}
                    onChange={(e) => setEditingSchool({ ...editingSchool, studentQuota: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">Account Status</label>
                  <select
                    value={editingSchool.status}
                    onChange={(e) => setEditingSchool({ ...editingSchool, status: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white outline-none"
                  >
                    <option value="Active">Active (Full ERP Access)</option>
                    <option value="Suspended">Suspended / Deactivated</option>
                    <option value="Pending">Pending Approval</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">License Expiry Date</label>
                  <input
                    type="date"
                    value={editingSchool.expiryDate}
                    onChange={(e) => setEditingSchool({ ...editingSchool, expiryDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono text-white outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingSchool(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-rose-600 hover:opacity-90 text-white text-xs font-bold shadow-lg shadow-rose-900/30 cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Save School Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
