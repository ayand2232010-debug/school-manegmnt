import React, { useState } from 'react';
import {
  BadgeDollarSign,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  Download,
  Filter,
  DollarSign,
  UserCheck,
  Building2,
  X,
  FileSpreadsheet,
  Printer,
  Eye
} from 'lucide-react';
import { PayrollRecord } from '../../types';
import { initialPayroll, initialTeachers } from '../../data/mockDatabase';
import { useAuth } from '../../context/AuthContext';
import { Modal } from '../common/Modal';
import { PrintableSlipWrapper } from '../common/PrintableSlipWrapper';

interface PayrollProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const PayrollManagementView: React.FC<PayrollProps> = ({ showToast }) => {
  const { activeRole, schoolProfile } = useAuth();
  const symbol = schoolProfile?.currencySymbol || '₹';
  const [payrollList, setPayrollList] = useState<PayrollRecord[]>(initialPayroll);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPayslipForSlip, setSelectedPayslipForSlip] = useState<PayrollRecord | null>(null);
  const [formData, setFormData] = useState({
    employeeName: initialTeachers[0]?.firstName + ' ' + initialTeachers[0]?.lastName,
    employeeId: initialTeachers[0]?.employeeId || 'EMP-TCH-01',
    role: initialTeachers[0]?.designation || 'Teacher',
    monthYear: 'August 2026',
    basicSalary: 60000,
    hra: 12000,
    transportAllowance: 4000,
    bonus: 2000,
    taxDeduction: 5000,
    pfDeduction: 2500,
    otherDeductions: 0
  });

  const filteredPayroll = payrollList.filter(p => {
    const matchesSearch =
      p.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.paymentStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPayrollVal = payrollList.reduce((acc, p) => acc + p.netPayable, 0);
  const totalPaid = payrollList.filter(p => p.paymentStatus === 'Paid').reduce((acc, p) => acc + p.netPayable, 0);

  const handleSavePayroll = (e: React.FormEvent) => {
    e.preventDefault();
    const net =
      Number(formData.basicSalary) +
      Number(formData.hra) +
      Number(formData.transportAllowance) +
      Number(formData.bonus) -
      Number(formData.taxDeduction) -
      Number(formData.pfDeduction) -
      Number(formData.otherDeductions);

    const newRecord: PayrollRecord = {
      id: `pr-${Date.now()}`,
      employeeId: formData.employeeId,
      employeeName: formData.employeeName,
      role: formData.role,
      monthYear: formData.monthYear,
      basicSalary: Number(formData.basicSalary),
      hra: Number(formData.hra),
      transportAllowance: Number(formData.transportAllowance),
      bonus: Number(formData.bonus),
      taxDeduction: Number(formData.taxDeduction),
      pfDeduction: Number(formData.pfDeduction),
      otherDeductions: Number(formData.otherDeductions),
      netPayable: net,
      paymentStatus: 'Processing'
    };

    setPayrollList(prev => [newRecord, ...prev]);
    showToast(`Salary payslip created for ${formData.employeeName}!`, 'success');
    setIsModalOpen(false);
  };

  const handleMarkPaid = (id: string) => {
    setPayrollList(prev =>
      prev.map(p =>
        p.id === id
          ? {
              ...p,
              paymentStatus: 'Paid',
              paymentDate: new Date().toISOString().split('T')[0]
            }
          : p
      )
    );
    showToast('Salary payment processed successfully!', 'success');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <BadgeDollarSign className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            HR & Payroll Management
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Generate staff salaries, manage allowances, tax deductions, and download payslips.
          </p>
        </div>

        {['Super Admin', 'School Admin', 'Accountant'].includes(activeRole) && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-md transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Generate Payslip
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Total Payroll Expenditure</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">{symbol}{totalPayrollVal.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Salaries Disbursed</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">{symbol}{totalPaid.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Pending Disbursal</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">
              {payrollList.filter(p => p.paymentStatus !== 'Paid').length}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Employees Processed</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">{payrollList.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search employee name or ID..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="Paid">Paid</option>
            <option value="Processing">Processing</option>
            <option value="On Hold">On Hold</option>
          </select>
        </div>
      </div>

      {/* Payroll Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-500 font-bold uppercase">
            <tr>
              <th className="p-3">Employee</th>
              <th className="p-3">Role</th>
              <th className="p-3">Month</th>
              <th className="p-3">Basic Pay</th>
              <th className="p-3">Allowances</th>
              <th className="p-3">Deductions</th>
              <th className="p-3">Net Salary</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredPayroll.map(p => {
              const allowances = p.hra + p.transportAllowance + p.bonus;
              const deductions = p.taxDeduction + p.pfDeduction + p.otherDeductions;

              return (
                <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">
                    {p.employeeName}
                    <span className="block text-[10px] text-slate-400 font-mono">{p.employeeId}</span>
                  </td>
                  <td className="p-3 text-slate-600 dark:text-slate-300">{p.role}</td>
                  <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">{p.monthYear}</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200 font-mono">{symbol}{p.basicSalary.toLocaleString()}</td>
                  <td className="p-3 text-emerald-600 dark:text-emerald-400 font-mono">+{symbol}{allowances.toLocaleString()}</td>
                  <td className="p-3 text-rose-600 dark:text-rose-400 font-mono">-{symbol}{deductions.toLocaleString()}</td>
                  <td className="p-3 font-extrabold text-slate-900 dark:text-white font-mono">{symbol}{p.netPayable.toLocaleString()}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.paymentStatus === 'Paid'
                          ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 border border-emerald-200'
                          : 'bg-amber-50 dark:bg-amber-950/80 text-amber-600 border border-amber-200'
                      }`}
                    >
                      {p.paymentStatus}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setSelectedPayslipForSlip(p)}
                        className="px-2 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-bold rounded flex items-center gap-1 cursor-pointer transition-colors"
                        title="View Official Salary Slip"
                      >
                        <Printer className="w-3.5 h-3.5 text-blue-600" />
                        Slip
                      </button>
                      {p.paymentStatus !== 'Paid' ? (
                        <button
                          onClick={() => handleMarkPaid(p.id)}
                          className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold rounded shadow-xs cursor-pointer"
                        >
                          Process Pay
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setSelectedPayslipForSlip(p);
                            showToast(`Opening official payslip for ${p.employeeName}`, 'info');
                          }}
                          className="p-1 text-slate-400 hover:text-indigo-600 rounded cursor-pointer"
                          title="Print / View Payslip"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* VIEW / PRINT OFFICIAL SALARY SLIP MODAL */}
      {selectedPayslipForSlip && (
        <Modal
          isOpen={!!selectedPayslipForSlip}
          onClose={() => setSelectedPayslipForSlip(null)}
          title={`Staff Salary Slip: ${selectedPayslipForSlip.employeeName}`}
          maxWidth="3xl"
        >
          <PrintableSlipWrapper
            title="Official Staff Monthly Salary & Payslip"
            subtitle={`Remuneration Slip for Month of ${selectedPayslipForSlip.monthYear}`}
            documentNo={`PAY-${selectedPayslipForSlip.id}`}
            date={selectedPayslipForSlip.paidDate || new Date().toLocaleDateString('en-IN')}
            badgeText={selectedPayslipForSlip.paymentStatus.toUpperCase()}
            badgeType={selectedPayslipForSlip.paymentStatus === 'Paid' ? 'success' : 'warning'}
            onClose={() => setSelectedPayslipForSlip(null)}
            onPrint={() => {
              showToast(`Printing Salary Slip for ${selectedPayslipForSlip.employeeName}`, 'success');
              window.print();
            }}
            signatories={{
              leftTitle: 'Employee Signature',
              centerTitle: 'Accounts & Finance Manager',
              rightTitle: schoolProfile.principalName || 'Principal / Secretary'
            }}
          >
            <div className="space-y-4">
              {/* Employee Metadata Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Staff Employee</span>
                  <p className="font-extrabold text-slate-900 dark:text-white">
                    {selectedPayslipForSlip.employeeName}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Designation / Role</span>
                  <p className="font-bold text-slate-800 dark:text-slate-200">
                    {selectedPayslipForSlip.role}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Employee Code</span>
                  <p className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {selectedPayslipForSlip.employeeId}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Payment Month</span>
                  <p className="font-semibold text-slate-700 dark:text-slate-300">
                    {selectedPayslipForSlip.monthYear}
                  </p>
                </div>
              </div>

              {/* Earnings & Deductions Breakdown Table */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Earnings */}
                <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                  <div className="bg-emerald-50 dark:bg-emerald-950/60 p-2.5 font-bold text-emerald-800 dark:text-emerald-300 border-b border-slate-200 dark:border-slate-700 flex justify-between">
                    <span>EARNINGS & ALLOWANCES</span>
                    <span>AMOUNT ({symbol})</span>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 p-2 space-y-1">
                    <div className="flex justify-between py-1 px-2 text-slate-700 dark:text-slate-300">
                      <span>Basic Pay:</span>
                      <span className="font-mono font-bold">{symbol}{selectedPayslipForSlip.basicSalary.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1 px-2 text-slate-700 dark:text-slate-300">
                      <span>House Rent Allowance (HRA):</span>
                      <span className="font-mono font-bold">{symbol}{selectedPayslipForSlip.hra.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1 px-2 text-slate-700 dark:text-slate-300">
                      <span>Transport / Dearness:</span>
                      <span className="font-mono font-bold">{symbol}{selectedPayslipForSlip.transportAllowance.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1 px-2 text-slate-700 dark:text-slate-300">
                      <span>Performance Bonus / Spl:</span>
                      <span className="font-mono font-bold">{symbol}{selectedPayslipForSlip.bonus.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-2 px-2 font-black text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800/40 rounded-lg">
                      <span>Gross Total Earnings:</span>
                      <span className="font-mono text-emerald-600">{symbol}{(selectedPayslipForSlip.basicSalary + selectedPayslipForSlip.hra + selectedPayslipForSlip.transportAllowance + selectedPayslipForSlip.bonus).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {/* Deductions */}
                <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                  <div className="bg-rose-50 dark:bg-rose-950/60 p-2.5 font-bold text-rose-800 dark:text-rose-300 border-b border-slate-200 dark:border-slate-700 flex justify-between">
                    <span>STATUTORY DEDUCTIONS</span>
                    <span>AMOUNT ({symbol})</span>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 p-2 space-y-1">
                    <div className="flex justify-between py-1 px-2 text-slate-700 dark:text-slate-300">
                      <span>Income Tax (TDS):</span>
                      <span className="font-mono font-bold">{symbol}{selectedPayslipForSlip.taxDeduction.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1 px-2 text-slate-700 dark:text-slate-300">
                      <span>Provident Fund (PF):</span>
                      <span className="font-mono font-bold">{symbol}{selectedPayslipForSlip.pfDeduction.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1 px-2 text-slate-700 dark:text-slate-300">
                      <span>Other Deductions / Loss of Pay:</span>
                      <span className="font-mono font-bold">{symbol}{selectedPayslipForSlip.otherDeductions.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-2 px-2 font-black text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800/40 rounded-lg">
                      <span>Total Deductions:</span>
                      <span className="font-mono text-rose-600">{symbol}{(selectedPayslipForSlip.taxDeduction + selectedPayslipForSlip.pfDeduction + selectedPayslipForSlip.otherDeductions).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Net Remuneration Total Bar */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex flex-col sm:flex-row items-center justify-between gap-2 shadow-lg">
                <div>
                  <span className="text-xs uppercase tracking-wider text-blue-200 font-bold">
                    Net Disbursed Take-Home Salary
                  </span>
                  <p className="text-xs text-blue-100 mt-0.5">
                    Direct Credit to Bank Account on file
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black font-mono tracking-tight">
                    {symbol}{selectedPayslipForSlip.netSalary.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            </div>
          </PrintableSlipWrapper>
        </Modal>
      )}

      {/* Add Payslip Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BadgeDollarSign className="w-5 h-5 text-indigo-600" />
                Generate Employee Payslip
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePayroll} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Staff Member</label>
                <select
                  value={formData.employeeId}
                  onChange={e => {
                    const tch = initialTeachers.find(t => t.employeeId === e.target.value);
                    if (tch) {
                      setFormData({
                        ...formData,
                        employeeId: tch.employeeId,
                        employeeName: `${tch.firstName} ${tch.lastName}`,
                        role: tch.designation,
                        basicSalary: tch.basicSalary
                      });
                    }
                  }}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                >
                  {initialTeachers.map(t => (
                    <option key={t.id} value={t.employeeId}>
                      {t.firstName} {t.lastName} ({t.designation})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Basic Salary ({symbol})</label>
                  <input
                    type="number"
                    value={formData.basicSalary}
                    onChange={e => setFormData({ ...formData, basicSalary: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">HRA Allowance ({symbol})</label>
                  <input
                    type="number"
                    value={formData.hra}
                    onChange={e => setFormData({ ...formData, hra: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tax Deduction ({symbol})</label>
                  <input
                    type="number"
                    value={formData.taxDeduction}
                    onChange={e => setFormData({ ...formData, taxDeduction: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">PF Deduction ({symbol})</label>
                  <input
                    type="number"
                    value={formData.pfDeduction}
                    onChange={e => setFormData({ ...formData, pfDeduction: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-md"
                >
                  Generate Payslip
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
