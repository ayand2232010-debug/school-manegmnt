import React from 'react';
import { Building2, Phone, Mail, Globe, MapPin, Award, CheckCircle2, QrCode } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { SchoolProfile } from '../../types';
import { PERMANENT_BRAND_LOGO } from '../../assets/brandLogo';

interface SchoolSlipHeaderProps {
  title: string;
  subtitle?: string;
  documentNo?: string;
  date?: string;
  badgeText?: string;
  badgeType?: 'success' | 'info' | 'warning' | 'purple' | 'neutral';
  compact?: boolean;
  overrideProfile?: Partial<SchoolProfile>;
}

export const SchoolSlipHeader: React.FC<SchoolSlipHeaderProps> = ({
  title,
  subtitle,
  documentNo,
  date = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
  badgeText = 'OFFICIAL COPY',
  badgeType = 'success',
  compact = false,
  overrideProfile
}) => {
  const { schoolProfile: contextProfile } = useAuth();
  const profile: SchoolProfile = {
    ...contextProfile,
    ...overrideProfile
  };

  const logoSrc = profile.logoUrl || PERMANENT_BRAND_LOGO;

  const badgeColorClasses = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700',
    info: 'bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-700',
    purple: 'bg-purple-50 text-purple-700 border-purple-300 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-700',
    warning: 'bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-700',
    neutral: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
  }[badgeType];

  return (
    <div className="w-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl border-2 border-slate-200 dark:border-slate-700/80 p-5 sm:p-6 shadow-xs relative overflow-hidden transition-all print:border-slate-800 print:shadow-none print:p-4 font-sans">
      {/* Subtle Background Watermark Pattern */}
      <div className="absolute -right-8 -bottom-8 opacity-[0.03] dark:opacity-[0.05] pointer-events-none select-none">
        <Building2 className="w-64 h-64 text-slate-900 dark:text-white" />
      </div>

      {/* Top Main School Identity Section */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 sm:gap-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        {/* School Logo */}
        <div className="shrink-0 flex items-center justify-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-1 bg-gradient-to-tr from-slate-100 to-white dark:from-slate-800 dark:to-slate-900 border border-slate-300 dark:border-slate-700 shadow-sm flex items-center justify-center overflow-hidden">
            <img
              src={logoSrc}
              alt={profile.name}
              className="w-full h-full object-contain rounded-xl"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Fallback to permanent logo if custom URL fails
                (e.currentTarget as HTMLImageElement).src = PERMANENT_BRAND_LOGO;
              }}
            />
          </div>
        </div>

        {/* School Core Info */}
        <div className="flex-1 text-center sm:text-left space-y-1.5">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="text-lg sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase leading-tight font-serif sm:font-sans">
              {profile.name}
            </h1>
            {profile.code && (
              <span className="px-2 py-0.5 text-[11px] font-mono font-bold rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Code: {profile.code}
              </span>
            )}
          </div>

          {/* Affiliation / Board & Tagline */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 text-xs font-semibold text-indigo-700 dark:text-indigo-400">
            <span className="flex items-center gap-1">
              <Award className="w-3.5 h-3.5 shrink-0" />
              {profile.affiliatedBoard || 'Recognized Educational Institution'}
            </span>
            {profile.tagline && (
              <>
                <span className="hidden sm:inline text-slate-300 dark:text-slate-600">•</span>
                <span className="text-slate-500 dark:text-slate-400 font-normal italic">
                  "{profile.tagline}"
                </span>
              </>
            )}
          </div>

          {/* School Address */}
          <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-600 dark:text-slate-300">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-rose-500" />
            <span className="font-medium">{profile.address || 'Campus Address, City, State, India'}</span>
          </div>

          {/* Contact Details Bar */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400 pt-0.5">
            {profile.phone && (
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-slate-400" />
                <span className="font-mono">{profile.phone}</span>
              </span>
            )}
            {profile.email && (
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-slate-400" />
                <span>{profile.email}</span>
              </span>
            )}
            {profile.website && (
              <span className="flex items-center gap-1 hidden md:flex">
                <Globe className="w-3 h-3 text-slate-400" />
                <span>{profile.website.replace(/^https?:\/\//, '')}</span>
              </span>
            )}
          </div>
        </div>

        {/* Right Stamp / Document Meta Box */}
        <div className="shrink-0 flex flex-col items-center sm:items-end justify-center text-center sm:text-right gap-1 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700 min-w-[140px]">
          <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg border flex items-center gap-1 ${badgeColorClasses}`}>
            <CheckCircle2 className="w-3 h-3" />
            {badgeText}
          </span>
          <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 mt-1">
            Session: <span className="font-mono text-indigo-600 dark:text-indigo-400">{profile.academicSession || '2026-2027'}</span>
          </p>
          <p className="text-[10px] text-slate-400 font-mono">
            Date: {date}
          </p>
        </div>
      </div>

      {/* Document Title Banner */}
      <div className="mt-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 bg-gradient-to-r from-slate-100 via-indigo-50/40 to-slate-100 dark:from-slate-800/90 dark:via-indigo-950/40 dark:to-slate-800/90 px-4 py-2.5 rounded-xl border border-indigo-100 dark:border-indigo-900/40">
        <div>
          <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
            <span>{title}</span>
            {subtitle && (
              <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400 border-l border-slate-300 dark:border-slate-600 pl-2">
                {subtitle}
              </span>
            )}
          </h2>
        </div>

        {documentNo && (
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-200">
            <span className="text-[10px] uppercase font-sans text-slate-400 font-bold">Doc / Ref No:</span>
            <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-indigo-600 dark:text-indigo-400 shadow-2xs">
              {documentNo}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
