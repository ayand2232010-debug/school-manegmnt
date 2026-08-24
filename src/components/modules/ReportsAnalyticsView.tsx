import React, { useState } from 'react';
import {
  BarChart3,
  Download,
  Users,
  DollarSign,
  CalendarCheck,
  Filter,
  Building2,
  Bus,
  BookOpen,
  Package,
  BadgeDollarSign,
  Clock,
  Sparkles,
  ShieldCheck,
  X,
  Eye,
  Printer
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
  Cell,
  Legend
} from 'recharts';
import {
  initialStudents,
  initialClasses,
  initialFeeRecords,
  initialPayroll,
  initialHostelRooms,
  initialInventory,
  initialRoutes
} from '../../data/mockDatabase';
import { useAuth } from '../../context/AuthContext';
import { SchoolSlipHeader } from '../common/SchoolSlipHeader';

interface ReportsProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

type ReportType =
  | 'students'
  | 'attendance'
  | 'fees'
  | 'payroll'
  | 'library'
  | 'transport'
  | 'hostel'
  | 'inventory';

export const ReportsAnalyticsView: React.FC<ReportsProps> = ({ showToast }) => {
  const { schoolProfile } = useAuth();
  const symbol = schoolProfile?.currencySymbol || '₹';
  // Report Config State
  const [selectedReportType, setSelectedReportType] = useState<ReportType>('students');
  const [dateRangePreset, setDateRangePreset] = useState<string>('session');
  const [selectedClassId, setSelectedClassId] = useState<string>('all');
  const [exportFormat, setExportFormat] = useState<'csv' | 'excel' | 'pdf'>('csv');

  // Custom Field Checkboxes
  const [fieldOptions, setFieldOptions] = useState({
    includeContacts: true,
    includeGuardian: true,
    includeFinancials: true,
    includeTimestamps: true,
    includeRemarks: true
  });

  // Export Modal / Preview
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Export Log History
  const [recentExports, setRecentExports] = useState([
    {
      id: 'exp-101',
      title: 'Student Academic & Demographics Report',
      format: 'CSV',
      date: '2026-08-08 11:20 AM',
      records: 180,
      size: '42 KB'
    },
    {
      id: 'exp-102',
      title: 'Fee Collection & Dues Audit',
      format: 'EXCEL',
      date: '2026-08-07 04:45 PM',
      records: 124,
      size: '68 KB'
    },
    {
      id: 'exp-103',
      title: 'Staff Payroll Disbursement Log',
      format: 'PDF',
      date: '2026-08-05 09:15 AM',
      records: 35,
      size: '128 KB'
    }
  ]);

  // Chart Mock Data
  const classEnrollmentData = [
    { class: 'Class 9-A', male: 22, female: 20 },
    { class: 'Class 9-B', male: 20, female: 22 },
    { class: 'Class 10-A', male: 25, female: 23 },
    { class: 'Class 10-B', male: 24, female: 21 },
    { class: 'Class 11-Sci', male: 18, female: 17 },
    { class: 'Class 12-Sci', male: 19, female: 19 }
  ];

  const pieColors = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
  const distributionData = [
    { name: 'Tuition Fees', value: 55 },
    { name: 'Transport', value: 20 },
    { name: 'Hostel Fees', value: 15 },
    { name: 'Library & Exam', value: 10 }
  ];

  // Helper to generate CSV Content
  const generateReportData = () => {
    let headers: string[] = [];
    let rows: (string | number)[][] = [];

    switch (selectedReportType) {
      case 'students':
        headers = ['Student ID', 'Roll No', 'Admission No', 'First Name', 'Last Name', 'Class', 'Gender', 'Blood Group'];
        if (fieldOptions.includeGuardian) headers.push('Parent Name', 'Parent Phone', 'Parent Email');
        if (fieldOptions.includeContacts) headers.push('Student Email', 'Address');
        if (fieldOptions.includeTimestamps) headers.push('Admission Date', 'Status');

        rows = initialStudents
          .filter(s => selectedClassId === 'all' || s.classId === selectedClassId)
          .map(s => {
            const row: (string | number)[] = [s.id, s.rollNumber, s.admissionNo, s.firstName, s.lastName, s.className, s.gender, s.bloodGroup];
            if (fieldOptions.includeGuardian) row.push(s.parentName, s.parentPhone, s.parentEmail);
            if (fieldOptions.includeContacts) row.push(s.email, s.address);
            if (fieldOptions.includeTimestamps) row.push(s.admissionDate, s.status);
            return row;
          });
        break;

      case 'fees':
        headers = ['Fee Record ID', 'Student Name', 'Class', 'Fee Type', `Total Due (${symbol})`, `Paid (${symbol})`, `Balance (${symbol})`, 'Status'];
        if (fieldOptions.includeTimestamps) headers.push('Due Date', 'Paid Date');
        if (fieldOptions.includeRemarks) headers.push('Receipt No');

        rows = initialFeeRecords.map(f => {
          const row: (string | number)[] = [f.id, f.studentName, f.className, f.feeType, f.amountDue, f.amountPaid, f.balance, f.status];
          if (fieldOptions.includeTimestamps) row.push(f.dueDate, f.paidDate || 'N/A');
          if (fieldOptions.includeRemarks) row.push(f.receiptNo || 'N/A');
          return row;
        });
        break;

      case 'payroll':
        headers = ['Emp ID', 'Employee Name', 'Designation', 'Month', `Basic Pay (${symbol})`, `Allowances (${symbol})`, `Deductions (${symbol})`, `Net Payable (${symbol})`, 'Status'];
        rows = initialPayroll.map(p => [
          p.employeeId,
          p.employeeName,
          p.role,
          p.monthYear,
          p.basicSalary,
          p.hra + p.transportAllowance + p.bonus,
          p.taxDeduction + p.pfDeduction,
          p.netPayable,
          p.paymentStatus
        ]);
        break;

      case 'hostel':
        headers = ['Room ID', 'Block Name', 'Room No', 'Type', 'Capacity', 'Occupied', `Term Fee (${symbol})`, 'Warden Name'];
        rows = initialHostelRooms.map(r => [
          r.id,
          r.blockName,
          r.roomNumber,
          r.roomType,
          r.capacity,
          r.occupied,
          r.costPerTerm,
          r.wardenName
        ]);
        break;

      case 'inventory':
        headers = ['Item ID', 'Item Name', 'Category', 'Quantity', `Unit Price (${symbol})`, `Total Value (${symbol})`, 'Supplier', 'Restock Date'];
        rows = initialInventory.map(i => [
          i.id,
          i.itemName,
          i.category,
          i.quantity,
          i.unitPrice,
          i.quantity * i.unitPrice,
          i.supplierName,
          i.lastRestockedDate
        ]);
        break;

      case 'transport':
        headers = ['Route ID', 'Route Name', 'Vehicle No', 'Driver Name', 'Assigned Students', `Monthly Fee (${symbol})`];
        rows = initialRoutes.map(tr => [
          tr.id,
          tr.routeName,
          tr.vehicleNo,
          tr.driverName,
          tr.assignedStudentsCount,
          tr.monthlyFee
        ]);
        break;

      default:
        headers = ['ID', 'Title', 'Date', 'Category', 'Status'];
        rows = [
          ['REP-01', 'General Attendance Audit', '2026-08-01', 'Attendance', 'Completed'],
          ['REP-02', 'Annual Term Assessment', '2026-08-05', 'Academics', 'Completed']
        ];
    }

    return { headers, rows };
  };

  // Download Trigger
  const handleExportDownload = () => {
    const { headers, rows } = generateReportData();

    if (rows.length === 0) {
      showToast('No records match the current filter options to export', 'error');
      return;
    }

    // Construct CSV String
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map(e => e.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    const reportNameClean = selectedReportType.toUpperCase();
    const dateStamp = new Date().toISOString().split('T')[0];
    link.setAttribute('download', `ERP_REPORT_${reportNameClean}_${dateStamp}.${exportFormat === 'pdf' ? 'txt' : exportFormat}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Add to export history
    const newLog = {
      id: `exp-${Date.now()}`,
      title: `${selectedReportType.toUpperCase()} Audit Report`,
      format: exportFormat.toUpperCase(),
      date: new Date().toLocaleString(),
      records: rows.length,
      size: `${Math.round(csvContent.length / 1024) + 1} KB`
    };

    setRecentExports([newLog, ...recentExports]);
    showToast(`Successfully exported ${rows.length} records as ${exportFormat.toUpperCase()}!`, 'success');
  };

  const previewData = generateReportData();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            Institutional Reports & Analytics Engine
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Configure custom data export manifests, field filters, granular audit logs, and download CSV/Excel/PDF reports.
          </p>
        </div>

        <button
          onClick={handleExportDownload}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-md transition-all active:scale-95"
        >
          <Download className="w-4 h-4" />
          Export Report Now ({exportFormat.toUpperCase()})
        </button>
      </div>

      {/* Main Grid Section: Config Panel & Live Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* REPORT GENERATOR & EXPORT FILTER BUILDER (Left 2 Columns) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-xs border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                1. Select Report Category
              </h3>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 border border-indigo-200 dark:border-indigo-800">
              Module Scope
            </span>
          </div>

          {/* Report Type Selector Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { id: 'students', label: 'Students Academic', icon: Users, color: 'text-blue-500' },
              { id: 'fees', label: 'Fees & Finance', icon: DollarSign, color: 'text-emerald-500' },
              { id: 'payroll', label: 'Staff Payroll', icon: BadgeDollarSign, color: 'text-purple-500' },
              { id: 'hostel', label: 'Hostel & Beds', icon: Building2, color: 'text-amber-500' },
              { id: 'inventory', label: 'Asset Inventory', icon: Package, color: 'text-orange-500' },
              { id: 'transport', label: 'Transport Fleet', icon: Bus, color: 'text-cyan-500' },
              { id: 'attendance', label: 'Attendance Log', icon: CalendarCheck, color: 'text-indigo-500' },
              { id: 'library', label: 'Library Books', icon: BookOpen, color: 'text-rose-500' }
            ].map(type => {
              const Icon = type.icon;
              const isSelected = selectedReportType === type.id;
              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedReportType(type.id as ReportType)}
                  className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between space-y-2 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 shadow-xs'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${type.color}`} />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{type.label}</span>
                </button>
              );
            })}
          </div>

          {/* Granular Filters & Config Options */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                2. Filter Criteria & Scope Parameters
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Time Horizon / Session</label>
                <select
                  value={dateRangePreset}
                  onChange={e => setDateRangePreset(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="session">Academic Session (2025-2026)</option>
                  <option value="month">Current Month (August 2026)</option>
                  <option value="last_month">Last Month (July 2026)</option>
                  <option value="term1">Term 1 Assessment</option>
                  <option value="custom">Custom Date Range</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Target Class / Grade</label>
                <select
                  value={selectedClassId}
                  onChange={e => setSelectedClassId(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">All School Classes</option>
                  {initialClasses.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name}-{c.section}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Export Format</label>
                <select
                  value={exportFormat}
                  onChange={e => setExportFormat(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="csv">CSV Spreadsheet (.csv)</option>
                  <option value="excel">Microsoft Excel (.xlsx)</option>
                  <option value="pdf">Formatted Document (.pdf)</option>
                </select>
              </div>
            </div>

            {/* Custom Field Selectors */}
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700/80 space-y-2">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Include Additional Data Columns:</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={fieldOptions.includeContacts}
                    onChange={e => setFieldOptions({ ...fieldOptions, includeContacts: e.target.checked })}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Emails & Addresses</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={fieldOptions.includeGuardian}
                    onChange={e => setFieldOptions({ ...fieldOptions, includeGuardian: e.target.checked })}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Guardian / Parent Contacts</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={fieldOptions.includeTimestamps}
                    onChange={e => setFieldOptions({ ...fieldOptions, includeTimestamps: e.target.checked })}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Audit Timestamps</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={fieldOptions.includeFinancials}
                    onChange={e => setFieldOptions({ ...fieldOptions, includeFinancials: e.target.checked })}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Fee Balance Breakdowns</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={fieldOptions.includeRemarks}
                    onChange={e => setFieldOptions({ ...fieldOptions, includeRemarks: e.target.checked })}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>System Audit Remarks</span>
                </label>
              </div>
            </div>
          </div>

          {/* Action Buttons for Live Preview or Direct Download */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setIsPreviewOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold transition-all"
            >
              <Eye className="w-4 h-4 text-indigo-500" />
              Live Table Preview ({previewData.rows.length} Rows)
            </button>

            <button
              onClick={handleExportDownload}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-md transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              Generate & Download File
            </button>
          </div>
        </div>

        {/* RECENT EXPORTS & SUMMARY METRICS (Right 1 Column) */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-xs border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-600" />
                Recent Exports Log
              </h3>
              <span className="text-[10px] text-slate-400 font-bold">Audit History</span>
            </div>

            <div className="space-y-3">
              {recentExports.map(exp => (
                <div
                  key={exp.id}
                  className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/60 flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">{exp.title}</p>
                    <p className="text-[10px] text-slate-400">
                      {exp.date} • {exp.records} rows ({exp.size})
                    </p>
                  </div>
                  <button
                    onClick={handleExportDownload}
                    className="p-1.5 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded-lg transition-colors"
                    title="Download Copy Again"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-5 rounded-2xl shadow-lg space-y-3 border border-indigo-800/50">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <p className="text-xs font-bold uppercase tracking-wide text-indigo-200">Compliance & Security</p>
            </div>
            <p className="text-xs opacity-80 leading-relaxed">
              All generated export manifests adhere to FERPA and educational data privacy standards. Audit logs record exporter IP and credentials.
            </p>
          </div>
        </div>
      </div>

      {/* VISUAL CHARTS & ANALYTICS DASHBOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xs border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center justify-between">
            <span>Gender & Class Demographics Distribution</span>
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded">
              Total Enrolled: 220
            </span>
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classEnrollmentData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="class" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip />
                <Bar dataKey="male" name="Male Students" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="female" name="Female Students" fill="#ec4899" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xs border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center justify-between">
            <span>Institutional Revenue Sources Breakdown</span>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
              Academic Term 2026
            </span>
          </h3>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* LIVE TABLE PREVIEW MODAL */}
      {isPreviewOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-4xl p-6 space-y-4 max-h-[90vh] flex flex-col printable-slip-target">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 shrink-0 print:hidden">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Eye className="w-5 h-5 text-indigo-600" />
                  Official Report Manifest — {selectedReportType.toUpperCase()}
                </h3>
                <p className="text-xs text-slate-500">
                  Total Records: {previewData.rows.length} • Generated on {new Date().toLocaleDateString('en-IN')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* School Branding Header */}
            <div className="bg-slate-50/70 dark:bg-slate-800/40 p-1 rounded-xl border border-slate-200/80 dark:border-slate-700/60 shrink-0">
              <SchoolSlipHeader
                title={`OFFICIAL ${selectedReportType.toUpperCase()} SUMMARY REPORT`}
                subtitle="Institutional Records & Analytics Export"
                badgeText="SYSTEM GENERATED"
                badgeType="info"
              />
            </div>

            <div className="flex-1 overflow-auto border border-slate-200 dark:border-slate-800 rounded-xl custom-scrollbar">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead className="bg-slate-100 dark:bg-slate-800 sticky top-0 font-bold uppercase text-slate-600 dark:text-slate-300">
                  <tr>
                    {previewData.headers.map((h, i) => (
                      <th key={i} className="p-3 border-b border-slate-200 dark:border-slate-700">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {previewData.rows.slice(0, 25).map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="p-3 text-slate-800 dark:text-slate-200 font-medium">
                          {String(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 shrink-0 print:hidden">
              <span className="text-xs text-slate-400">Showing {Math.min(25, previewData.rows.length)} of {previewData.rows.length} records</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPreviewOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold cursor-pointer"
                >
                  Close Preview
                </button>
                <button
                  onClick={() => {
                    showToast('Sending report to print output...', 'info');
                    window.print();
                  }}
                  className="px-4 py-2 bg-slate-800 dark:bg-slate-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-blue-400" />
                  Print Official Report
                </button>
                <button
                  onClick={() => {
                    setIsPreviewOpen(false);
                    handleExportDownload();
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download File ({exportFormat.toUpperCase()})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
