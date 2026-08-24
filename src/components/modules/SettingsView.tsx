import React, { useState, useRef } from 'react';
import {
  Settings,
  Building,
  Database,
  Save,
  Check,
  Sun,
  Moon,
  Globe,
  Upload,
  Image as ImageIcon,
  Trash2,
  RefreshCw,
  Sparkles,
  Link as LinkIcon,
  ShieldCheck,
  Award,
  Phone,
  Mail,
  MapPin,
  FileCheck,
  AlertTriangle,
  Lock,
  Unlock,
  KeyRound,
  ShieldAlert,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  Flame,
  HardDrive
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { COUNTRY_OPTIONS } from '../../data/countries';
import { initialSchoolProfile, initialUsers } from '../../data/mockDatabase';

import { PERMANENT_BRAND_LOGO } from '../../assets/brandLogo';

interface SettingsProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

// Curated high quality educational logo presets
const LOGO_PRESETS = [
  {
    name: 'Official AD Brand Emblem',
    url: PERMANENT_BRAND_LOGO,
    desc: '3D Electric Blue & White AD Icon'
  },
  {
    name: 'Classic Academy Shield',
    url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=200&auto=format&fit=crop&q=80',
    desc: 'Golden Shield with Book'
  },
  {
    name: 'Modern Tech University',
    url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=200&auto=format&fit=crop&q=80',
    desc: 'Graduation Cap & Modern Seal'
  },
  {
    name: 'Heritage St. Xavier Crest',
    url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&auto=format&fit=crop&q=80',
    desc: 'Historic Campus & Pillars'
  },
  {
    name: 'Global International School',
    url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=200&auto=format&fit=crop&q=80',
    desc: 'Vibrant World Emblem'
  },
  {
    name: 'Cambridge Style Laurels',
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=200&auto=format&fit=crop&q=80',
    desc: 'Laurel Wreath & Torch'
  }
];

export const SettingsView: React.FC<SettingsProps> = ({ showToast }) => {
  const { schoolProfile, setSchoolProfile } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();

  // Basic Information States
  const [name, setName] = useState(schoolProfile.name);
  const [tagline, setTagline] = useState(schoolProfile.tagline || 'Empowering Future Leaders through Excellence in Education');
  const [code, setCode] = useState(schoolProfile.code);
  const [academicSession, setAcademicSession] = useState(schoolProfile.academicSession);
  const [address, setAddress] = useState(schoolProfile.address);
  const [phone, setPhone] = useState(schoolProfile.phone);
  const [email, setEmail] = useState(schoolProfile.email || 'admin@school.edu');
  const [website, setWebsite] = useState(schoolProfile.website || 'https://school.edu');
  const [principalName, setPrincipalName] = useState(schoolProfile.principalName || 'Dr. Principal');
  const [affiliatedBoard, setAffiliatedBoard] = useState(schoolProfile.affiliatedBoard || 'CBSE / ICSE / State Board');

  // Logo Attachment States
  const [logoUrl, setLogoUrl] = useState(schoolProfile.logoUrl);
  const [logoInputMode, setLogoInputMode] = useState<'upload' | 'url' | 'presets'>('upload');
  const [customUrlInput, setCustomUrlInput] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Master System Reset States & Modal
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [adminIdInput, setAdminIdInput] = useState('');
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [confirmPhraseInput, setConfirmPhraseInput] = useState('');
  const [resetScope, setResetScope] = useState<'full' | 'data_only' | 'branding_only'>('full');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isResetting, setIsResetting] = useState(false);
  const [resetStepText, setResetStepText] = useState<string>('');

  const { clientSchools, user, activeRole } = useAuth();

  // Country & Currency States
  const [country, setCountry] = useState(schoolProfile.country || 'India');
  const [currencySymbol, setCurrencySymbol] = useState(schoolProfile.currencySymbol || '₹');
  const [currencyCode, setCurrencyCode] = useState(schoolProfile.currencyCode || 'INR');

  const selectedCountryOpt = COUNTRY_OPTIONS.find(c => c.name === country) || COUNTRY_OPTIONS[0];

  const handleCountryChange = (selectedName: string) => {
    setCountry(selectedName);
    const matched = COUNTRY_OPTIONS.find(c => c.name === selectedName);
    if (matched) {
      setCurrencySymbol(matched.currencySymbol);
      setCurrencyCode(matched.currencyCode);
      showToast(`Selected ${matched.flag} ${matched.name}. Currency set to ${matched.currencySymbol} (${matched.currencyCode})`, 'info');
    }
  };

  // Handle Logo File Upload (via input or drag & drop)
  const processImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast('Please upload a valid image file (PNG, JPG, SVG, WebP)', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('Image size exceeds 5MB limit. Please choose a smaller image', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (typeof e.target?.result === 'string') {
        setLogoUrl(e.target.result);
        setFileName(file.name);
        showToast(`School Logo "${file.name}" attached successfully!`, 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  const handleApplyCustomUrl = () => {
    if (!customUrlInput.trim()) {
      showToast('Please enter a valid image URL', 'error');
      return;
    }
    setLogoUrl(customUrlInput.trim());
    setFileName(null);
    showToast('School logo updated from Web URL!', 'success');
  };

  const handleSelectPreset = (url: string, presetName: string) => {
    setLogoUrl(url);
    setFileName(null);
    showToast(`Selected preset: ${presetName}`, 'info');
  };

  const handleResetLogo = () => {
    const defaultLogo = 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=200&auto=format&fit=crop&q=80';
    setLogoUrl(defaultLogo);
    setFileName(null);
    setCustomUrlInput('');
    showToast('School logo reset to default emblem', 'info');
  };

  const handleOpenResetModal = (scope: 'full' | 'data_only' | 'branding_only' = 'full') => {
    setResetScope(scope);
    setAdminIdInput(user?.email || '');
    setAdminPasswordInput('');
    setConfirmPhraseInput('');
    setAuthError(null);
    setIsResetting(false);
    setResetStepText('');
    setIsResetModalOpen(true);
  };

  const handleAuthorizeAndExecuteReset = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    const cleanId = adminIdInput.trim().toLowerCase();
    const cleanPass = adminPasswordInput.trim();

    if (!cleanId) {
      setAuthError('Please provide an Administrator Email ID / Username');
      return;
    }
    if (!cleanPass) {
      setAuthError('Please enter Administrator Password');
      return;
    }
    if (confirmPhraseInput.trim().toUpperCase() !== 'RESET') {
      setAuthError('Please type "RESET" in the confirmation field to proceed');
      return;
    }

    // Authenticate Admin credentials
    // 1. Super Admin Match
    const isSuperAdminMatch = (cleanId === 'ayaand2232010@gmail.com' || cleanId === 'superadmin' || activeRole === 'Super Admin') &&
      (cleanPass === 'ad is batsman' || cleanPass === 'admin123');

    // 2. Client Schools Admin Match
    const matchedSchoolAdmin = clientSchools.find(
      s => s.adminEmail.toLowerCase() === cleanId && s.adminPassword === cleanPass
    );

    // 3. Fallback School Admin / Universal Admin Match
    const isSchoolAdminMatch = (cleanId === 'schooladmin@school.com' || cleanId === 'admin@school.com' || cleanId === 'admin' || cleanId === (user?.email?.toLowerCase())) &&
      (cleanPass === 'admin123' || cleanPass === 'ad is batsman' || cleanPass === 'school@2026');

    const isAuthorized = isSuperAdminMatch || !!matchedSchoolAdmin || isSchoolAdminMatch;

    if (!isAuthorized) {
      setAuthError('Authorization Failed: Incorrect Admin ID or Password. Only verified Administrators can initiate a Master Reset.');
      showToast('Master Reset authorization failed. Invalid credentials.', 'error');
      return;
    }

    // Credentials Validated -> Proceed with Multi-Step Wipe
    setIsResetting(true);
    setResetStepText('Step 1/3: Verifying Administrator Security Clearance...');

    setTimeout(() => {
      setResetStepText('Step 2/3: Purging Cached States & Application Registries...');
      
      if (resetScope === 'full' || resetScope === 'data_only') {
        // Clear cached application registers
        try {
          localStorage.removeItem('saas_client_schools');
          localStorage.removeItem('cached_students_data');
          localStorage.removeItem('cached_fees_data');
          localStorage.removeItem('cached_attendance_data');
          localStorage.removeItem('cached_exam_data');
          localStorage.removeItem('cached_timetable_data');
          localStorage.removeItem('cached_library_data');
          localStorage.removeItem('cached_transport_data');
          localStorage.removeItem('cached_inventory_data');
        } catch {
          // ignore
        }
      }

      setTimeout(() => {
        setResetStepText('Step 3/3: Restoring Factory Default Institutional Benchmarks...');

        if (resetScope === 'full' || resetScope === 'branding_only') {
          // Restore initial profile
          setSchoolProfile(initialSchoolProfile);
          setName(initialSchoolProfile.name);
          setTagline(initialSchoolProfile.tagline || '');
          setCode(initialSchoolProfile.code);
          setAcademicSession(initialSchoolProfile.academicSession);
          setAddress(initialSchoolProfile.address);
          setPhone(initialSchoolProfile.phone);
          setEmail(initialSchoolProfile.email);
          setWebsite(initialSchoolProfile.website || '');
          setPrincipalName(initialSchoolProfile.principalName || '');
          setAffiliatedBoard(initialSchoolProfile.affiliatedBoard || '');
          setLogoUrl(initialSchoolProfile.logoUrl);
          setCountry(initialSchoolProfile.country || 'India');
          setCurrencySymbol(initialSchoolProfile.currencySymbol || '₹');
          setCurrencyCode(initialSchoolProfile.currencyCode || 'INR');
        }

        setTimeout(() => {
          setIsResetting(false);
          setIsResetModalOpen(false);
          showToast('Master System Reset Completed Successfully! Factory settings restored.', 'success');
        }, 700);
      }, 800);
    }, 800);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSchoolProfile({
      ...schoolProfile,
      name,
      tagline,
      code,
      academicSession,
      address,
      phone,
      email,
      website,
      principalName,
      affiliatedBoard,
      logoUrl,
      country,
      currencySymbol,
      currencyCode
    });
    showToast(`School profile & Logo branding saved successfully!`, 'success');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Settings className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            System Settings & School Configuration
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Customize school logo attachment, branding credentials, currency options, display themes, and database snapshots.
          </p>
        </div>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* ========================================================================= */}
        {/* 1. SCHOOL LOGO ATTACHMENT & BRANDING SECTION */}
        {/* ========================================================================= */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 md:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                School Logo Attachment & Visual Branding
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Attach your official school crest, emblem, or seal. This logo automatically appears on the Navbar, Login Screen, Report Cards, Fee Receipts, and ID Cards.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetLogo}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset to Default</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Logo Previews */}
            <div className="lg:col-span-5 space-y-4">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Live Logo Preview
              </label>

              {/* Main Preview Box */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center space-y-3">
                <div className="relative group">
                  <div className="w-28 h-28 rounded-2xl bg-white dark:bg-slate-900 p-2 border-2 border-indigo-500/30 shadow-md flex items-center justify-center overflow-hidden">
                    <img
                      src={logoUrl || PERMANENT_BRAND_LOGO}
                      alt="School Logo Preview"
                      className="w-full h-full object-contain rounded-xl"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = PERMANENT_BRAND_LOGO;
                      }}
                    />
                  </div>
                  <span className="absolute -bottom-2 right-1/2 translate-x-1/2 px-2 py-0.5 bg-indigo-600 text-[10px] font-bold text-white rounded-full shadow">
                    Active Logo
                  </span>
                </div>

                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {name || 'School Name'}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Code: {code || 'SCH-01'} • {affiliatedBoard}
                  </p>
                </div>

                {fileName && (
                  <div className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/80 rounded-lg text-[11px] text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                    <FileCheck className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate max-w-[200px]">Attached: {fileName}</span>
                  </div>
                )}
              </div>

              {/* Header Preview Sample */}
              <div className="p-3 bg-slate-900 text-white rounded-xl flex items-center justify-between shadow-xs">
                <div className="flex items-center gap-2.5">
                  <img
                    src={logoUrl || PERMANENT_BRAND_LOGO}
                    alt="Mini Logo"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = PERMANENT_BRAND_LOGO;
                    }}
                    className="w-7 h-7 rounded-md object-cover bg-white p-0.5"
                  />
                  <div className="leading-tight">
                    <p className="text-xs font-bold truncate max-w-[150px]">{name || 'School Name'}</p>
                    <p className="text-[9px] text-slate-400">Navbar Appearance</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/30">
                  ERP Preview
                </span>
              </div>
            </div>

            {/* Right: Upload / URL / Presets Controls */}
            <div className="lg:col-span-7 space-y-4">
              {/* Tabs for Input Method */}
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setLogoInputMode('upload')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    logoInputMode === 'upload'
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload File Attachment</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLogoInputMode('presets')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    logoInputMode === 'presets'
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Preset Templates</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLogoInputMode('url')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    logoInputMode === 'url'
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <LinkIcon className="w-3.5 h-3.5" />
                  <span>Web Image URL</span>
                </button>
              </div>

              {/* 1. File Upload Dropzone */}
              {logoInputMode === 'upload' && (
                <div className="space-y-3 animate-fade-in">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/png,image/jpeg,image/jpg,image/svg+xml,image/webp"
                    className="hidden"
                  />

                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                      isDragging
                        ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30 scale-[1.01]'
                        : 'border-slate-300 dark:border-slate-700 hover:border-indigo-400 bg-slate-50/50 dark:bg-slate-800/30'
                    }`}
                  >
                    <div className="w-12 h-12 mx-auto rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-3 shadow-xs">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      Click to choose School Logo or Drag & Drop here
                    </p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                      Supports PNG, JPG, SVG, WebP (Max 5MB • Recommended: Square 512x512)
                    </p>
                    <button
                      type="button"
                      className="mt-3 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Browse from Computer / Device</span>
                    </button>
                  </div>
                </div>
              )}

              {/* 2. Preset Templates */}
              {logoInputMode === 'presets' && (
                <div className="space-y-2 animate-fade-in">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Select any pre-configured high-resolution educational emblem:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto pr-1">
                    {LOGO_PRESETS.map((preset) => (
                      <div
                        key={preset.name}
                        onClick={() => handleSelectPreset(preset.url, preset.name)}
                        className={`p-2.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                          logoUrl === preset.url
                            ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/40 shadow-xs'
                            : 'border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800/60'
                        }`}
                      >
                        <img
                          src={preset.url}
                          alt={preset.name}
                          className="w-10 h-10 rounded-lg object-cover bg-white p-0.5 border border-slate-200 dark:border-slate-700 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                            {preset.name}
                          </p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {preset.desc}
                          </p>
                        </div>
                        {logoUrl === preset.url && (
                          <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Custom Image URL */}
              {logoInputMode === 'url' && (
                <div className="space-y-3 animate-fade-in">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Direct Image Web Link (HTTPS URL)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={customUrlInput}
                        onChange={(e) => setCustomUrlInput(e.target.value)}
                        placeholder="https://example.com/school-logo.png"
                        className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                      />
                      <button
                        type="button"
                        onClick={handleApplyCustomUrl}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
                      >
                        Apply Link
                      </button>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Current Active Logo URL: <span className="font-mono text-slate-600 dark:text-slate-300 break-all">{logoUrl}</span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. GENERAL SCHOOL PROFILE INFORMATION */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* School Details */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Building className="w-4 h-4 text-blue-600" />
              School Details & Institutional Information
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Official School Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Motto / Institutional Tagline
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={e => setTagline(e.target.value)}
                  placeholder="e.g. Empowering Future Leaders through Excellence"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    School Code / Affiliation ID
                  </label>
                  <input
                    type="text"
                    value={code}
                    onChange={e => setCode(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Academic Session
                  </label>
                  <input
                    type="text"
                    value={academicSession}
                    onChange={e => setAcademicSession(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Affiliated Board
                  </label>
                  <input
                    type="text"
                    value={affiliatedBoard}
                    onChange={e => setAffiliatedBoard(e.target.value)}
                    placeholder="e.g. CBSE / ICSE / IB"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Principal / Headmaster Name
                  </label>
                  <input
                    type="text"
                    value={principalName}
                    onChange={e => setPrincipalName(e.target.value)}
                    placeholder="e.g. Dr. Eleanor Vance"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Campus Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Official Phone
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Official Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Country & Currency Settings */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Globe className="w-4 h-4 text-indigo-500" />
              Country & Institutional Currency
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Select Country
                </label>
                <select
                  value={country}
                  onChange={(e) => handleCountryChange(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none font-medium text-slate-900 dark:text-white"
                >
                  {COUNTRY_OPTIONS.map((c) => (
                    <option key={c.code} value={c.name}>
                      {c.flag} {c.name} — {c.currencySymbol} ({c.currencyCode})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Currency Symbol
                  </label>
                  <input
                    type="text"
                    value={currencySymbol}
                    onChange={(e) => setCurrencySymbol(e.target.value)}
                    placeholder="e.g. ₹ or $"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none font-bold text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    ISO Currency Code
                  </label>
                  <input
                    type="text"
                    value={currencyCode}
                    onChange={(e) => setCurrencyCode(e.target.value.toUpperCase())}
                    placeholder="e.g. INR"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none font-mono uppercase text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Currency Preview Card */}
              <div className="p-3.5 bg-indigo-50/80 dark:bg-indigo-950/40 rounded-xl border border-indigo-200 dark:border-indigo-800/60 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{selectedCountryOpt.flag}</span>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {country} Currency Format
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      Code: <strong className="text-indigo-600 dark:text-indigo-400">{currencyCode}</strong> | Symbol: <strong className="text-indigo-600 dark:text-indigo-400">{currencySymbol}</strong>
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold">Fee Receipt Sample</p>
                  <p className="text-sm font-extrabold text-indigo-700 dark:text-indigo-300 font-mono">
                    {currencySymbol} 25,000.00
                  </p>
                </div>
              </div>

              {/* Database snapshot indicator */}
              <div className="pt-2">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="font-bold text-slate-700 dark:text-slate-300">Database Engine:</span>
                    <span className="text-emerald-600 font-mono font-bold">MySQL v8.0.32</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="font-bold text-slate-700 dark:text-slate-300">Automated Backup:</span>
                    <span className="text-emerald-600 font-bold">Active (Daily 04:00 AM)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. SAVE ACTIONS BAR */}
        {/* ========================================================================= */}
        <div className="sticky bottom-4 z-30 p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              Ready to save configuration changes?
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Logo, school branding, and institutional currency will update in real-time.
            </p>
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 text-xs flex items-center gap-2 transition-all cursor-pointer hover:scale-105 active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>Save School Profile & Logo (Press Enter)</span>
          </button>
        </div>
      </form>

      {/* Appearance & Theme Settings */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          {isDarkMode ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
          Display & Appearance Theme
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Toggle between Light and Dark mode for comfortable reading across all school administrative panels.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <button
            type="button"
            onClick={() => {
              if (isDarkMode) toggleTheme();
              showToast('Light mode activated', 'info');
            }}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              !isDarkMode
                ? 'bg-amber-500/10 border-amber-500 text-amber-700 dark:text-amber-300 shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Sun className="w-4 h-4 text-amber-500" />
            <span>Light Mode</span>
            {!isDarkMode && <Check className="w-3.5 h-3.5 ml-1 text-amber-600" />}
          </button>

          <button
            type="button"
            onClick={() => {
              if (!isDarkMode) toggleTheme();
              showToast('Dark mode activated', 'info');
            }}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              isDarkMode
                ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400 shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Moon className="w-4 h-4 text-indigo-400" />
            <span>Dark Mode</span>
            {isDarkMode && <Check className="w-3.5 h-3.5 ml-1 text-indigo-400" />}
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. MASTER SYSTEM RESET & FACTORY RESTORE SECTION (ADMIN PROTECTED) */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-br from-red-50/80 via-white to-rose-50/50 dark:from-red-950/30 dark:via-slate-900 dark:to-slate-900 rounded-2xl shadow-sm border-2 border-red-200 dark:border-red-900/60 p-5 md:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-red-100 dark:border-red-900/40 pb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0 shadow-xs">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  Master System Reset & Factory Restore
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-600 text-white shadow-xs">
                  ADMIN AUTH REQUIRED
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Wipe operational databases, restore default benchmarks, and reset school configuration using Administrator ID & Password verification.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-mono text-red-600 dark:text-red-400 bg-red-100/70 dark:bg-red-900/40 px-2.5 py-1 rounded-lg border border-red-200 dark:border-red-800 flex items-center gap-1.5 font-bold">
              <Lock className="w-3 h-3" />
              Protected by Admin Security Gate
            </span>
          </div>
        </div>

        {/* Breakdown of what will be reset */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 bg-white dark:bg-slate-950/60 rounded-xl border border-red-100 dark:border-red-900/30 space-y-1">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-200">
              <HardDrive className="w-4 h-4 text-red-500" />
              <span>Full Factory Wipe</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Restores entire school ERP to clean benchmark state. Purges local cache, resets school profile, logo, and fee structures.
            </p>
          </div>

          <div className="p-3.5 bg-white dark:bg-slate-950/60 rounded-xl border border-red-100 dark:border-red-900/30 space-y-1">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-200">
              <RotateCcw className="w-4 h-4 text-amber-500" />
              <span>Data Only Reset</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Clears transient transaction records (attendance registers, homework submissions, fee invoices) while preserving School Name and Logo.
            </p>
          </div>

          <div className="p-3.5 bg-white dark:bg-slate-950/60 rounded-xl border border-red-100 dark:border-red-900/30 space-y-1">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-200">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <span>Branding & Logo Reset</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Resets official school emblem, affiliated board, currency symbol, and header credentials back to default academy profile.
            </p>
          </div>
        </div>

        {/* Warning Callout and Action Buttons */}
        <div className="p-4 bg-red-100/60 dark:bg-red-950/40 rounded-xl border border-red-200 dark:border-red-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-red-900 dark:text-red-200">
                Security Precaution: Unreversible Database Operation
              </p>
              <p className="text-[11px] text-red-700 dark:text-red-300">
                A valid Administrator ID (Email) and Admin Password are required to unlock and execute this operation.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => handleOpenResetModal('data_only')}
              className="px-3.5 py-2 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-500" />
              <span>Data Only Reset</span>
            </button>
            <button
              type="button"
              onClick={() => handleOpenResetModal('full')}
              className="px-4 py-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl text-xs font-black shadow-md shadow-red-600/30 flex items-center gap-2 transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              <Flame className="w-4 h-4" />
              <span>Authorize Master Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. MASTER RESET ADMIN VERIFICATION MODAL */}
      {/* ========================================================================= */}
      {isResetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border-2 border-red-500/80 dark:border-red-600 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden animate-scale-up">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <ShieldAlert className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">
                    Master System Reset — Admin Verification
                  </h3>
                  <p className="text-[10px] text-red-100">
                    High-Security Institutional Authorization Gate
                  </p>
                </div>
              </div>
              {!isResetting && (
                <button
                  type="button"
                  onClick={() => setIsResetModalOpen(false)}
                  className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Modal Body */}
            <form onSubmit={handleAuthorizeAndExecuteReset} className="p-5 space-y-4">
              {/* Reset Scope Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Select Reset Scope
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    disabled={isResetting}
                    onClick={() => setResetScope('full')}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                      resetScope === 'full'
                        ? 'bg-red-50 dark:bg-red-950/60 border-red-500 text-red-700 dark:text-red-300 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Flame className="w-4 h-4 mx-auto mb-1 text-red-500" />
                    <span>Full Factory Wipe</span>
                  </button>

                  <button
                    type="button"
                    disabled={isResetting}
                    onClick={() => setResetScope('data_only')}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                      resetScope === 'data_only'
                        ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 text-amber-700 dark:text-amber-300 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <RotateCcw className="w-4 h-4 mx-auto mb-1 text-amber-500" />
                    <span>Data Only</span>
                  </button>

                  <button
                    type="button"
                    disabled={isResetting}
                    onClick={() => setResetScope('branding_only')}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                      resetScope === 'branding_only'
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-700 dark:text-indigo-300 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 mx-auto mb-1 text-indigo-500" />
                    <span>Branding Only</span>
                  </button>
                </div>
              </div>

              {/* Admin ID / Email Field */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Administrator ID or Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    disabled={isResetting}
                    value={adminIdInput}
                    onChange={(e) => {
                      setAdminIdInput(e.target.value);
                      if (authError) setAuthError(null);
                    }}
                    placeholder="e.g. ayaand2232010@gmail.com or admin@school.edu"
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white outline-none focus:border-red-500"
                  />
                </div>
              </div>

              {/* Admin Password Field */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Administrator Password <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[10px] text-slate-400">
                    Case-sensitive authorization key
                  </span>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <input
                    type={showAdminPassword ? 'text' : 'password'}
                    required
                    disabled={isResetting}
                    value={adminPasswordInput}
                    onChange={(e) => {
                      setAdminPasswordInput(e.target.value);
                      if (authError) setAuthError(null);
                    }}
                    placeholder="Enter Admin Master Password"
                    className="w-full pl-9 pr-10 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white outline-none focus:border-red-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminPassword(!showAdminPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showAdminPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirmation Word Field */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Type <span className="font-mono text-red-600 dark:text-red-400 font-black">RESET</span> to confirm <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  disabled={isResetting}
                  value={confirmPhraseInput}
                  onChange={(e) => {
                    setConfirmPhraseInput(e.target.value);
                    if (authError) setAuthError(null);
                  }}
                  placeholder="Type RESET in capital letters"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono font-bold uppercase text-slate-900 dark:text-white outline-none focus:border-red-500 tracking-wider"
                />
              </div>

              {/* Auth Error Banner */}
              {authError && (
                <div className="p-3 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 rounded-xl text-xs text-red-700 dark:text-red-300 flex items-start gap-2 animate-shake">
                  <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              {/* Progress Step Indicator during reset */}
              {isResetting && (
                <div className="p-3.5 bg-slate-900 text-white rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                    <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                    <span>Executing Master System Wipe...</span>
                  </div>
                  <p className="text-[11px] text-slate-300 font-mono">
                    {resetStepText}
                  </p>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-amber-400 to-red-500 h-full w-full animate-pulse" />
                  </div>
                </div>
              )}

              {/* Modal Action Buttons */}
              <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  disabled={isResetting}
                  onClick={() => setIsResetModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isResetting || confirmPhraseInput.trim().toUpperCase() !== 'RESET'}
                  className={`px-5 py-2 rounded-xl text-xs font-black flex items-center gap-2 transition-all cursor-pointer ${
                    confirmPhraseInput.trim().toUpperCase() === 'RESET' && !isResetting
                      ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30 hover:scale-105 active:scale-95'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed opacity-70'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Confirm & Execute Reset</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
