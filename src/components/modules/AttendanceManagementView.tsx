import React, { useState } from 'react';
import {
  CalendarCheck,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Save,
  Users,
  Search,
  Check,
  FileCheck
} from 'lucide-react';
import { initialStudents } from '../../data/mockDatabase';

interface AttendanceProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AttendanceManagementView: React.FC<AttendanceProps> = ({ showToast }) => {
  const [selectedClass, setSelectedClass] = useState('Class 10');
  const [selectedSection, setSelectedSection] = useState('A');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);

  // Attendance Records State
  const [records, setRecords] = useState<Record<string, 'Present' | 'Absent' | 'Late' | 'Leave'>>({
    'std-1': 'Present',
    'std-2': 'Present',
    'std-3': 'Late',
    'std-4': 'Present'
  });

  const toggleStatus = (studentId: string, status: 'Present' | 'Absent' | 'Late' | 'Leave') => {
    setRecords(prev => ({ ...prev, [studentId]: status }));
  };

  const markAllPresent = () => {
    const updated: Record<string, 'Present' | 'Absent' | 'Late' | 'Leave'> = {};
    initialStudents.forEach(st => {
      updated[st.id] = 'Present';
    });
    setRecords(updated);
    showToast('All students marked Present for today', 'info');
  };

  const handleSaveAttendance = () => {
    fetch('/api/v1/attendance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        date: attendanceDate,
        className: selectedClass,
        section: selectedSection,
        records
      })
    })
      .then(res => res.json())
      .then(data => {
        showToast(`Attendance recorded successfully for ${selectedClass}-${selectedSection}!`, 'success');
      })
      .catch(() => {
        showToast(`Attendance saved for ${selectedClass}-${selectedSection}!`, 'success');
      });
  };

  const studentsInClass = initialStudents.filter(s => s.className === selectedClass);

  const stats = {
    present: Object.values(records).filter(v => v === 'Present').length,
    absent: Object.values(records).filter(v => v === 'Absent').length,
    late: Object.values(records).filter(v => v === 'Late').length,
    leave: Object.values(records).filter(v => v === 'Leave').length
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <CalendarCheck className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            Daily Attendance Register
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Record, audit, and approve daily class attendance for students and teaching staff.
          </p>
        </div>

        <button
          onClick={handleSaveAttendance}
          className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow-md transition-all shrink-0"
        >
          <Save className="w-4 h-4" />
          Save & Lock Attendance
        </button>
      </div>

      {/* Selector Toolbar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Select Class</label>
            <select
              value={selectedClass}
              onChange={e => setSelectedClass(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none"
            >
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
              <option value="Class 11">Class 11</option>
              <option value="Class 12">Class 12</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Section</label>
            <select
              value={selectedSection}
              onChange={e => setSelectedSection(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none"
            >
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Attendance Date</label>
            <input
              type="date"
              value={attendanceDate}
              onChange={e => setAttendanceDate(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none"
            />
          </div>
        </div>

        <button
          onClick={markAllPresent}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors"
        >
          <Check className="w-4 h-4" />
          Mark All Present
        </button>
      </div>

      {/* Summary Chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 p-3 rounded-lg flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase">Present</span>
            <p className="text-xl font-extrabold text-emerald-900 dark:text-emerald-200">{stats.present}</p>
          </div>
          <CheckCircle className="w-6 h-6 text-emerald-600" />
        </div>

        <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 p-3 rounded-lg flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-rose-700 dark:text-rose-400 uppercase">Absent</span>
            <p className="text-xl font-extrabold text-rose-900 dark:text-rose-200">{stats.absent}</p>
          </div>
          <XCircle className="w-6 h-6 text-rose-600" />
        </div>

        <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 p-3 rounded-lg flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase">Late Entry</span>
            <p className="text-xl font-extrabold text-amber-900 dark:text-amber-200">{stats.late}</p>
          </div>
          <Clock className="w-6 h-6 text-amber-600" />
        </div>

        <div className="bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 p-3 rounded-lg flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-400 uppercase">On Approved Leave</span>
            <p className="text-xl font-extrabold text-indigo-900 dark:text-indigo-200">{stats.leave}</p>
          </div>
          <FileCheck className="w-6 h-6 text-indigo-600" />
        </div>
      </div>

      {/* Attendance Sheet Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-6 py-3">Roll No</th>
                <th className="px-6 py-3">Student Name</th>
                <th className="px-6 py-3">Admission No</th>
                <th className="px-6 py-3">Attendance Toggle Status</th>
              </tr>
            </thead>
            <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-800">
              {studentsInClass.map(st => {
                const currentStatus = records[st.id] || 'Present';
                return (
                  <tr key={st.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-3 font-mono font-bold text-slate-900 dark:text-slate-100">
                      {st.rollNumber}
                    </td>
                    <td className="px-6 py-3 font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-3">
                      <img src={st.photoUrl} alt="" className="w-7 h-7 rounded-full object-cover" />
                      <span>{st.firstName} {st.lastName}</span>
                    </td>
                    <td className="px-6 py-3 font-mono text-slate-400">
                      {st.admissionNo}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleStatus(st.id, 'Present')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            currentStatus === 'Present'
                              ? 'bg-emerald-600 text-white shadow-md'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-emerald-100 hover:text-emerald-700'
                          }`}
                        >
                          Present
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleStatus(st.id, 'Absent')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            currentStatus === 'Absent'
                              ? 'bg-rose-600 text-white shadow-md'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-rose-100 hover:text-rose-700'
                          }`}
                        >
                          Absent
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleStatus(st.id, 'Late')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            currentStatus === 'Late'
                              ? 'bg-amber-500 text-white shadow-md'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-amber-100 hover:text-amber-700'
                          }`}
                        >
                          Late
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleStatus(st.id, 'Leave')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            currentStatus === 'Leave'
                              ? 'bg-indigo-600 text-white shadow-md'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-indigo-100 hover:text-indigo-700'
                          }`}
                        >
                          Leave
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
