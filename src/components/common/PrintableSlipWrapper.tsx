import React from 'react';
import { Printer, Download, X, ShieldCheck, Check } from 'lucide-react';
import { SchoolSlipHeader } from './SchoolSlipHeader';
import { useAuth } from '../../context/AuthContext';

interface PrintableSlipWrapperProps {
  title: string;
  subtitle?: string;
  documentNo?: string;
  date?: string;
  badgeText?: string;
  badgeType?: 'success' | 'info' | 'warning' | 'purple' | 'neutral';
  onClose?: () => void;
  onPrint?: () => void;
  showSignatures?: boolean;
  signatories?: {
    leftTitle?: string;
    centerTitle?: string;
    rightTitle?: string;
  };
  children: React.ReactNode;
}

export const PrintableSlipWrapper: React.FC<PrintableSlipWrapperProps> = ({
  title,
  subtitle,
  documentNo,
  date,
  badgeText,
  badgeType,
  onClose,
  onPrint,
  showSignatures = true,
  signatories = {
    leftTitle: 'Prepared / Issued By',
    centerTitle: 'Accounts / Verification Officer',
    rightTitle: 'Principal / Authorized Signatory'
  },
  children
}) => {
  const { schoolProfile } = useAuth();

  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      window.print();
    }
  };

  return (
    <div className="printable-slip-wrapper w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden font-sans text-slate-800 dark:text-slate-100 animate-fade-in print:border-none print:shadow-none print:bg-white print:text-black">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="flex items-center justify-between px-5 py-3 bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 print:hidden">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
            Official Institutional Document Preview
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Slip (Ctrl + P)</span>
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors cursor-pointer"
              title="Close Preview"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Printable Document Body */}
      <div className="p-4 sm:p-6 space-y-5 print:p-0">
        {/* Dynamic School Header from Settings */}
        <SchoolSlipHeader
          title={title}
          subtitle={subtitle}
          documentNo={documentNo}
          date={date}
          badgeText={badgeText}
          badgeType={badgeType}
        />

        {/* Content Slotted In */}
        <div className="document-content-area space-y-4">
          {children}
        </div>

        {/* Official Signatures & Verification Block */}
        {showSignatures && (
          <div className="pt-6 border-t-2 border-dashed border-slate-200 dark:border-slate-800 print:border-slate-400 mt-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              {/* Left Signatory */}
              <div className="space-y-6 flex flex-col justify-end">
                <div className="h-10 flex items-end justify-center">
                  <div className="w-36 border-b border-slate-400 dark:border-slate-600 print:border-black" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 print:text-black">
                    {signatories.leftTitle}
                  </p>
                  <p className="text-[10px] text-slate-400">Authorized Signature</p>
                </div>
              </div>

              {/* Center Seal / Officer */}
              <div className="space-y-6 flex flex-col justify-end items-center">
                <div className="h-10 flex items-center justify-center">
                  <div className="w-20 h-10 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center text-[9px] font-bold text-slate-400 uppercase tracking-widest print:border-slate-500">
                    OFFICIAL SEAL
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 print:text-black">
                    {signatories.centerTitle}
                  </p>
                  <p className="text-[10px] text-slate-400">Institutional Stamp</p>
                </div>
              </div>

              {/* Right Principal Signatory */}
              <div className="space-y-6 flex flex-col justify-end">
                <div className="h-10 flex items-end justify-center">
                  <div className="w-36 border-b border-slate-400 dark:border-slate-600 print:border-black" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 print:text-black">
                    {schoolProfile.principalName ? `${schoolProfile.principalName}` : signatories.rightTitle}
                  </p>
                  <p className="text-[10px] text-slate-400">Head of Institution / Principal</p>
                </div>
              </div>
            </div>

            {/* Document Footnote */}
            <div className="flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-400 dark:text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800 print:border-slate-300">
              <span>This is a computer-generated official document authorized by {schoolProfile.name}.</span>
              <span className="font-mono">Generated: {new Date().toLocaleString('en-IN')}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
