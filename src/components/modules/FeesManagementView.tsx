import React, { useState } from 'react';
import {
  DollarSign,
  Plus,
  Search,
  Receipt,
  Download,
  CheckCircle,
  AlertTriangle,
  Clock,
  Printer,
  CreditCard,
  Building2,
  FileText
} from 'lucide-react';
import { initialFeeRecords, initialStudents } from '../../data/mockDatabase';
import { FeeRecord } from '../../types';
import { Modal } from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import { PrintableSlipWrapper } from '../common/PrintableSlipWrapper';

interface FeesProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const FeesManagementView: React.FC<FeesProps> = ({ showToast }) => {
  const { schoolProfile } = useAuth();
  const symbol = schoolProfile.currencySymbol || '₹';
  const [feeRecords, setFeeRecords] = useState<FeeRecord[]>(initialFeeRecords);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCollectModalOpen, setIsCollectModalOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<FeeRecord | null>(null);

  const [formData, setFormData] = useState({
    studentId: 'std-1',
    studentName: 'Alex Morgan',
    className: 'Class 10-A',
    feeType: 'Tuition Fee - Quarter 3',
    amountDue: 1800,
    amountPaid: 1800,
    paymentMethod: 'Credit Card' as any,
    transactionId: `TXN-${Date.now().toString().slice(-6)}`
  });

  const handleCollectFee = (e: React.FormEvent) => {
    e.preventDefault();
    const student = initialStudents.find(s => s.id === formData.studentId);
    const newRecord: FeeRecord = {
      id: `fee-${Date.now()}`,
      studentId: formData.studentId,
      studentName: student ? `${student.firstName} ${student.lastName}` : formData.studentName,
      className: student ? `${student.className}-${student.section}` : formData.className,
      feeType: formData.feeType,
      amountDue: formData.amountDue,
      amountPaid: formData.amountPaid,
      discount: 0,
      fine: 0,
      balance: formData.amountDue - formData.amountPaid,
      dueDate: '2026-09-30',
      paidDate: new Date().toISOString().split('T')[0],
      status: formData.amountPaid >= formData.amountDue ? 'Paid' : 'Partial',
      paymentMethod: formData.paymentMethod,
      receiptNo: `RCP-2026-${Math.floor(1000 + Math.random() * 9000)}`
    };

    setFeeRecords(prev => [newRecord, ...prev]);
    showToast(`Payment receipt ${newRecord.receiptNo} generated successfully!`, 'success');
    setIsCollectModalOpen(false);
  };

  const filteredRecords = feeRecords.filter(f =>
    f.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.receiptNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.feeType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            Fees Collection & Financial Ledger
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Process student tuition fees, print official receipts, set up fee breakdowns, and audit pending dues.
          </p>
        </div>

        <button
          onClick={() => setIsCollectModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold shadow-md transition-all"
        >
          <CreditCard className="w-4 h-4" />
          Collect Fee & Print Receipt
        </button>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 uppercase font-bold block mb-1">Total Fee Collections</span>
          <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">{symbol}184,500</span>
          <p className="text-[10px] text-emerald-600 font-bold mt-1">↑ 14% higher than previous term</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 uppercase font-bold block mb-1">Pending Outstanding Dues</span>
          <span className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 font-mono">{symbol}24,000</span>
          <p className="text-[10px] text-rose-500 font-bold mt-1">18 students with pending dues</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 uppercase font-bold block mb-1">Receipts Issued Today</span>
          <span className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 font-mono">14 Receipts</span>
          <p className="text-[10px] text-slate-400 font-bold mt-1">All synced with accounting ledger</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by student or receipt no..."
            className="w-full pl-9 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-purple-500 rounded-lg text-xs outline-none"
          />
        </div>

        <span className="text-xs text-slate-400 font-semibold">
          Showing {filteredRecords.length} Transactions
        </span>
      </div>

      {/* Fee Records Data Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-6 py-3">Receipt No</th>
                <th className="px-6 py-3">Student Name</th>
                <th className="px-6 py-3">Fee Type</th>
                <th className="px-6 py-3">Amount Due</th>
                <th className="px-6 py-3">Amount Paid</th>
                <th className="px-6 py-3">Payment Method</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-800">
              {filteredRecords.map(rec => (
                <tr key={rec.id} className="hover:bg-purple-50/20 dark:hover:bg-purple-950/20 transition-colors">
                  <td className="px-6 py-3 font-mono font-bold text-slate-900 dark:text-slate-100">
                    {rec.receiptNo}
                  </td>
                  <td className="px-6 py-3">
                    <div className="font-bold text-slate-800 dark:text-slate-200">{rec.studentName}</div>
                    <div className="text-[10px] text-slate-400">{rec.className}</div>
                  </td>
                  <td className="px-6 py-3 font-medium text-slate-600 dark:text-slate-400">
                    {rec.feeType}
                  </td>
                  <td className="px-6 py-3 font-mono font-semibold text-slate-800 dark:text-slate-200">
                    {symbol}{rec.amountDue.toLocaleString()}
                  </td>
                  <td className="px-6 py-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {symbol}{rec.amountPaid.toLocaleString()}
                  </td>
                  <td className="px-6 py-3 font-medium text-slate-500">
                    {rec.paymentMethod}
                  </td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        rec.status === 'Paid'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {rec.status}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <button
                      onClick={() => setSelectedReceipt(rec)}
                      className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded font-bold text-[11px] inline-flex items-center gap-1"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* COLLECT FEE MODAL */}
      <Modal
        isOpen={isCollectModalOpen}
        onClose={() => setIsCollectModalOpen(false)}
        title="Record Fee Payment & Issue Receipt"
        maxWidth="xl"
      >
        <form onSubmit={handleCollectFee} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Select Student
            </label>
            <select
              value={formData.studentId}
              onChange={e => {
                const std = initialStudents.find(s => s.id === e.target.value);
                setFormData({
                  ...formData,
                  studentId: e.target.value,
                  studentName: std ? `${std.firstName} ${std.lastName}` : '',
                  className: std ? `${std.className}-${std.section}` : ''
                });
              }}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
            >
              {initialStudents.map(s => (
                <option key={s.id} value={s.id}>
                  {s.firstName} {s.lastName} ({s.className}-{s.section} | Adm: {s.admissionNo})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Fee Head / Description
            </label>
            <input
              type="text"
              required
              value={formData.feeType}
              onChange={e => setFormData({ ...formData, feeType: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Amount Due ({symbol})
              </label>
              <input
                type="number"
                required
                value={formData.amountDue}
                onChange={e => setFormData({ ...formData, amountDue: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Amount Paid ({symbol})
              </label>
              <input
                type="number"
                required
                value={formData.amountPaid}
                onChange={e => setFormData({ ...formData, amountPaid: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Payment Method
            </label>
            <select
              value={formData.paymentMethod}
              onChange={e => setFormData({ ...formData, paymentMethod: e.target.value as any })}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
            >
              <option value="Cash">Cash</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Cheque">Cheque</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsCollectModalOpen(false)}
              className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold"
            >
              Generate Receipt
            </button>
          </div>
        </form>
      </Modal>

      {/* RECEIPT PRINT PREVIEW MODAL */}
      {selectedReceipt && (
        <Modal
          isOpen={!!selectedReceipt}
          onClose={() => setSelectedReceipt(null)}
          title="Official School Fee Receipt"
          maxWidth="2xl"
        >
          <PrintableSlipWrapper
            title="Official Student Fee Payment Receipt"
            subtitle="Original Student Counterfoil Copy"
            documentNo={selectedReceipt.receiptNo}
            date={selectedReceipt.paidDate || 'Today'}
            badgeText={selectedReceipt.status === 'Paid' ? 'PAID IN FULL' : 'PARTIAL PAYMENT'}
            badgeType={selectedReceipt.status === 'Paid' ? 'success' : 'warning'}
            onClose={() => setSelectedReceipt(null)}
            onPrint={() => {
              showToast(`Printing Fee Receipt ${selectedReceipt.receiptNo}`, 'success');
              window.print();
            }}
            signatories={{
              leftTitle: 'Fee Counter Cashier',
              centerTitle: 'Accounts Officer',
              rightTitle: schoolProfile.principalName || 'Principal'
            }}
          >
            {/* Student & Payment Metadata Table */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-xs">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Student Name:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{selectedReceipt.studentName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Class & Section:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{selectedReceipt.className}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Student ID / Adm No:</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{selectedReceipt.studentId}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Payment Mode:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{selectedReceipt.paymentMethod}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Transaction Ref:</span>
                  <span className="font-mono text-slate-700 dark:text-slate-300">TXN-{selectedReceipt.receiptNo.slice(-6)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Academic Session:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{schoolProfile.academicSession || '2026-2027'}</span>
                </div>
              </div>
            </div>

            {/* Fee Itemization Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold uppercase text-[11px] border-b border-slate-200 dark:border-slate-700">
                  <tr>
                    <th className="p-3">Fee Particulars / Head</th>
                    <th className="p-3 text-right">Total Due ({symbol})</th>
                    <th className="p-3 text-right">Discount ({symbol})</th>
                    <th className="p-3 text-right">Amount Paid ({symbol})</th>
                    <th className="p-3 text-right">Balance Due ({symbol})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-sans">
                  <tr>
                    <td className="p-3 font-semibold text-slate-900 dark:text-white">
                      {selectedReceipt.feeType}
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-slate-800 dark:text-slate-200">
                      {symbol}{selectedReceipt.amountDue.toLocaleString()}
                    </td>
                    <td className="p-3 text-right font-mono text-slate-500">
                      {symbol}{(selectedReceipt.discount || 0).toLocaleString()}
                    </td>
                    <td className="p-3 text-right font-mono font-black text-emerald-600 dark:text-emerald-400">
                      {symbol}{selectedReceipt.amountPaid.toLocaleString()}
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-rose-600 dark:text-rose-400">
                      {symbol}{selectedReceipt.balance.toLocaleString()}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Total Paid Highlight Banner */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/60 dark:to-slate-900 border border-emerald-200 dark:border-emerald-800">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  Total Amount Received in Counter
                </span>
                <p className="text-2xl font-black text-emerald-700 dark:text-emerald-300 font-mono">
                  {symbol}{selectedReceipt.amountPaid.toLocaleString()}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                  Payment Status: {selectedReceipt.status === 'Paid' ? 'Settled & Verified' : 'Partially Cleared'}
                </p>
              </div>

              <div className="text-right">
                <span className="text-[10px] uppercase text-slate-400 font-bold">Outstanding Balance:</span>
                <p className="text-lg font-bold font-mono text-rose-600 dark:text-rose-400">
                  {symbol}{selectedReceipt.balance.toLocaleString()}
                </p>
              </div>
            </div>
          </PrintableSlipWrapper>
        </Modal>
      )}
    </div>
  );
};

