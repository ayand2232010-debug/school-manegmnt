import React, { useState } from 'react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  ShieldCheck,
  FileText,
  LockKeyhole,
  CheckCircle2,
  X,
  HelpCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { PERMANENT_BRAND_LOGO } from '../../assets/brandLogo';

interface LoginViewProps {
  showToast?: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

type PolicyTab = 'privacy' | 'terms' | 'security' | 'support' | null;

export const LoginView: React.FC<LoginViewProps> = ({ showToast }) => {
  const { login, schoolProfile } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [activePolicyModal, setActivePolicyModal] = useState<PolicyTab>(null);

  const activeLogo = schoolProfile.logoUrl || PERMANENT_BRAND_LOGO;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMessage('Please enter your email or username');
      return;
    }
    if (!password) {
      setErrorMessage('Please enter your password');
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    setTimeout(() => {
      const success = login(email, undefined, password);
      setIsLoading(false);
      if (success) {
        if (showToast) showToast(`Successfully signed in!`, 'success');
      } else {
        setErrorMessage('Invalid email/username or password. Please check your credentials and try again.');
      }
    }, 400);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans select-none">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-indigo-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Clean Centered Login Card */}
      <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-3xl p-7 sm:p-8 shadow-2xl backdrop-blur-xl relative z-10 space-y-6">
        {/* Branding Header */}
        <div className="text-center space-y-3">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-slate-900/90 border border-blue-500/40 p-1.5 shadow-2xl shadow-blue-600/30 group transition-all duration-300 hover:scale-105">
            <img
              src={activeLogo || PERMANENT_BRAND_LOGO}
              alt="School Brand Logo"
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                if (target.src !== PERMANENT_BRAND_LOGO) {
                  target.src = PERMANENT_BRAND_LOGO;
                }
              }}
              className="w-full h-full rounded-xl object-cover shadow-inner"
            />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            {schoolProfile.name}
          </h1>
          <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span>Sign in to access your authorized workspace</span>
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium flex items-center gap-2 animate-fade-in">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email / Username Field */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-300">
              Email / Username
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email or username"
                className="w-full pl-10 pr-4 py-3 bg-slate-800/80 border border-slate-700/80 rounded-xl text-xs font-medium text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-300">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-10 pr-10 py-3 bg-slate-800/80 border border-slate-700/80 rounded-xl text-xs font-medium text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer p-1"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 hover:from-indigo-500 hover:to-blue-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99] disabled:opacity-50 mt-2"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Sign In to ERP</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Nice Copyright & Policy Section */}
      <footer className="mt-8 text-center text-xs text-slate-400 relative z-10 max-w-lg px-4 space-y-2.5">
        {/* Policy Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-slate-400">
          <button
            onClick={() => setActivePolicyModal('privacy')}
            className="hover:text-indigo-400 transition-colors cursor-pointer underline underline-offset-2 hover:no-underline"
          >
            Privacy Policy
          </button>
          <span className="text-slate-600">•</span>
          <button
            onClick={() => setActivePolicyModal('terms')}
            className="hover:text-indigo-400 transition-colors cursor-pointer underline underline-offset-2 hover:no-underline"
          >
            Terms of Service
          </button>
          <span className="text-slate-600">•</span>
          <button
            onClick={() => setActivePolicyModal('security')}
            className="hover:text-indigo-400 transition-colors cursor-pointer underline underline-offset-2 hover:no-underline"
          >
            Security Policy
          </button>
          <span className="text-slate-600">•</span>
          <button
            onClick={() => setActivePolicyModal('support')}
            className="hover:text-indigo-400 transition-colors cursor-pointer underline underline-offset-2 hover:no-underline"
          >
            Help & Support
          </button>
        </div>

        {/* Copyright Text */}
        <p className="text-[11px] text-slate-500">
          &copy; {new Date().getFullYear()} <span className="font-semibold text-slate-400">{schoolProfile.name}</span>. All rights reserved. Powered by ERP Enterprise Core.
        </p>
      </footer>

      {/* Policy Modal Dialog */}
      {activePolicyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-6 shadow-2xl relative space-y-4 text-slate-200">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-indigo-400">
                {activePolicyModal === 'privacy' && <LockKeyhole className="w-5 h-5" />}
                {activePolicyModal === 'terms' && <FileText className="w-5 h-5" />}
                {activePolicyModal === 'security' && <ShieldCheck className="w-5 h-5" />}
                {activePolicyModal === 'support' && <HelpCircle className="w-5 h-5" />}
                <h3 className="font-bold text-sm text-white capitalize">
                  {activePolicyModal === 'privacy' && 'Privacy Policy'}
                  {activePolicyModal === 'terms' && 'Terms of Service'}
                  {activePolicyModal === 'security' && 'Security & Compliance Policy'}
                  {activePolicyModal === 'support' && 'Help & Technical Support'}
                </h3>
              </div>
              <button
                onClick={() => setActivePolicyModal(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Body */}
            <div className="text-xs text-slate-300 space-y-3 leading-relaxed max-h-[60vh] overflow-y-auto pr-1">
              {activePolicyModal === 'privacy' && (
                <>
                  <p>
                    <strong className="text-white">Data Confidentiality:</strong> All student records, employee profiles, attendance logs, and financial transactions stored in this system are strictly encrypted with AES-256 and protected under institutional compliance regulations.
                  </p>
                  <ul className="space-y-1.5 list-disc list-inside text-slate-400">
                    <li>Zero commercial sharing or third-party marketing tracking.</li>
                    <li>Automated data pseudonymization for confidential academic analytics.</li>
                    <li>End-to-end role-based privacy barriers for parent and student portals.</li>
                  </ul>
                </>
              )}

              {activePolicyModal === 'terms' && (
                <>
                  <p>
                    <strong className="text-white">Authorized Access Only:</strong> This ERP portal is solely reserved for verified school administration, teachers, staff, students, and guardians.
                  </p>
                  <ul className="space-y-1.5 list-disc list-inside text-slate-400">
                    <li>Users are responsible for safeguarding login credentials.</li>
                    <li>Every session and update is logged for audit and institutional integrity.</li>
                    <li>Unauthorized intrusion attempts will result in automated account locking and IP suspension.</li>
                  </ul>
                </>
              )}

              {activePolicyModal === 'security' && (
                <>
                  <p>
                    <strong className="text-white">Enterprise Security Architecture:</strong>
                  </p>
                  <ul className="space-y-1.5 text-slate-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>256-Bit SSL/TLS in-transit data encryption.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Granular RBAC (Role Based Access Control) boundaries.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Daily automated hot backups and snapshot redundancy.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Real-time session timeout and intrusion prevention.</span>
                    </li>
                  </ul>
                </>
              )}

              {activePolicyModal === 'support' && (
                <>
                  <p>
                    Need assistance accessing your account or resetting credentials? Contact our support team:
                  </p>
                  <div className="p-3.5 bg-slate-800/80 rounded-xl space-y-1.5 border border-slate-700">
                    <div className="text-[11px] text-slate-400">IT Helpdesk & Technical Support Email:</div>
                    <a
                      href="mailto:ayaand@gmail.com"
                      className="font-mono text-indigo-400 hover:text-indigo-300 font-semibold text-sm block transition-colors underline underline-offset-2"
                    >
                      ayaand@gmail.com
                    </a>
                  </div>
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setActivePolicyModal(null)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


