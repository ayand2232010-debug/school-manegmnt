import React, { useState } from 'react';
import {
  BookOpen,
  Plus,
  Search,
  Award,
  Calendar,
  FileCheck,
  CheckCircle,
  Printer,
  ChevronRight,
  Check,
  X,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { initialExams, initialStudents } from '../../data/mockDatabase';
import { Exam } from '../../types';
import { Modal } from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import { PrintableSlipWrapper } from '../common/PrintableSlipWrapper';

interface ExamsProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const ExamsManagementView: React.FC<ExamsProps> = ({ showToast }) => {
  const { schoolProfile } = useAuth();
  const [exams, setExams] = useState<Exam[]>(initialExams);
  const [selectedExam, setSelectedExam] = useState<Exam | null>(initialExams[0]);
  const [selectedStudentForReport, setSelectedStudentForReport] = useState<any | null>(null);
  const [isNewExamModalOpen, setIsNewExamModalOpen] = useState(false);
  const [newExamForm, setNewExamForm] = useState({
    name: '',
    className: 'Class 10',
    examType: 'Mid-Term' as 'Unit Test' | 'Mid-Term' | 'Final Exam',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0]
  });

  // Gradebook State for Marks Entry
  const [marksState, setMarksState] = useState<Record<string, Record<string, number>>>({
    'std-1': { Physics: 88, Mathematics: 94, Chemistry: 85, English: 90, Computer: 96 },
    'std-2': { Physics: 78, Mathematics: 82, Chemistry: 74, English: 85, Computer: 91 },
    'std-3': { Physics: 92, Mathematics: 98, Chemistry: 95, English: 88, Computer: 99 },
    'std-4': { Physics: 65, Mathematics: 70, Chemistry: 68, English: 72, Computer: 80 }
  });

  const handleMarkChange = (studentId: string, subject: string, score: number) => {
    setMarksState(prev => ({
      ...prev,
      [studentId]: {
        ...(prev[studentId] || {}),
        [subject]: Math.min(100, Math.max(0, score))
      }
    }));
  };

  const handleCreateExamSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExamForm.name.trim()) {
      showToast('Please enter an Examination Title', 'error');
      return;
    }

    const created: Exam = {
      id: `ex-${Date.now()}`,
      name: newExamForm.name.trim(),
      classId: 'cls-10',
      className: newExamForm.className,
      examType: newExamForm.examType,
      startDate: newExamForm.startDate,
      endDate: newExamForm.endDate,
      status: 'Upcoming'
    };

    setExams(prev => [created, ...prev]);
    setSelectedExam(created);
    setIsNewExamModalOpen(false);
    setNewExamForm({
      name: '',
      className: 'Class 10',
      examType: 'Mid-Term',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0]
    });
    showToast(`Exam "${created.name}" scheduled successfully!`, 'success');
  };

  const getGrade = (score: number) => {
    if (score >= 90) return { grade: 'A+', color: 'text-emerald-600 font-bold' };
    if (score >= 80) return { grade: 'A', color: 'text-blue-600 font-bold' };
    if (score >= 70) return { grade: 'B', color: 'text-amber-600 font-bold' };
    if (score >= 60) return { grade: 'C', color: 'text-orange-600 font-bold' };
    return { grade: 'F', color: 'text-rose-600 font-bold' };
  };

  const subjects = ['Physics', 'Mathematics', 'Chemistry', 'English', 'Computer'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            Exams, Gradebook & Report Cards
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Schedule mid-terms and final examinations, record student marks, calculate GPAs, and publish digital report cards.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsNewExamModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Schedule New Exam
          </button>

          <button
            onClick={() => {
              showToast('Gradebook scores saved to central database!', 'success');
            }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-md transition-all cursor-pointer"
          >
            <FileCheck className="w-4 h-4" />
            Publish Exam Marks
          </button>
        </div>
      </div>

      {/* Active Exam Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {exams.map(ex => (
          <div
            key={ex.id}
            onClick={() => setSelectedExam(ex)}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              selectedExam?.id === ex.id
                ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 dark:border-blue-500 shadow-md ring-1 ring-blue-500/20'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                {ex.examType}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">{ex.startDate}</span>
            </div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">{ex.name}</h3>
            <p className="text-xs text-slate-500 mt-1">{ex.className} • Max Marks: {ex.maxMarks}</p>
          </div>
        ))}
      </div>

      {/* Gradebook Grid Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Gradebook Entry Sheet: {selectedExam?.name} ({selectedExam?.className})
            </h3>
            <p className="text-xs text-slate-400">Enter scores per subject out of 100 max marks</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-6 py-3">Roll No</th>
                <th className="px-6 py-3">Student Name</th>
                {subjects.map(s => (
                  <th key={s} className="px-4 py-3 text-center">{s}</th>
                ))}
                <th className="px-4 py-3 text-center">Total Score</th>
                <th className="px-4 py-3 text-center">Grade</th>
                <th className="px-6 py-3 text-right">Report Card</th>
              </tr>
            </thead>
            <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-800">
              {initialStudents.map(st => {
                const studentScores = marksState[st.id] || { Physics: 80, Mathematics: 85, Chemistry: 78, English: 88, Computer: 92 };
                const total: number = (Object.values(studentScores) as number[]).reduce((a: number, b: number) => a + b, 0);
                const avg: number = Math.round(total / subjects.length);
                const gradeInfo = getGrade(avg);

                return (
                  <tr key={st.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-3 font-mono font-bold text-slate-800 dark:text-slate-200">
                      {st.rollNumber}
                    </td>
                    <td className="px-6 py-3 font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                      <img src={st.photoUrl} alt="" className="w-7 h-7 rounded-full object-cover" />
                      <span>{st.firstName} {st.lastName}</span>
                    </td>

                    {subjects.map(subj => (
                      <td key={subj} className="px-4 py-3 text-center">
                        <input
                          type="number"
                          value={studentScores[subj] || 0}
                          onChange={e => handleMarkChange(st.id, subj, Number(e.target.value))}
                          className="w-16 text-center py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-xs font-mono font-bold outline-none focus:border-blue-500"
                        />
                      </td>
                    ))}

                    <td className="px-4 py-3 text-center font-mono font-bold text-slate-900 dark:text-white">
                      {total} / 500
                    </td>
                    <td className={`px-4 py-3 text-center font-mono text-xs ${gradeInfo.color}`}>
                      {gradeInfo.grade} ({avg}%)
                    </td>

                    <td className="px-6 py-3 text-right">
                      <button
                        onClick={() => setSelectedStudentForReport({ student: st, scores: studentScores, total, avg, grade: gradeInfo.grade })}
                        className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded font-bold text-[11px] inline-flex items-center gap-1"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Card
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* REPORT CARD MODAL */}
      {selectedStudentForReport && (
        <Modal
          isOpen={!!selectedStudentForReport}
          onClose={() => setSelectedStudentForReport(null)}
          title={`Official Student Report Card - ${selectedStudentForReport.student.firstName} ${selectedStudentForReport.student.lastName}`}
          maxWidth="3xl"
        >
          <PrintableSlipWrapper
            title="Official Academic Performance & Marks Report Card"
            subtitle={`${selectedExam?.name || 'Annual Term Examination'} • Session ${schoolProfile.academicSession || '2026-2027'}`}
            documentNo={`REP-${selectedStudentForReport.student.rollNumber}`}
            date={new Date().toLocaleDateString('en-IN')}
            badgeText={`GRADE ${selectedStudentForReport.grade}`}
            badgeType={selectedStudentForReport.grade === 'A+' || selectedStudentForReport.grade === 'A' ? 'success' : 'info'}
            onClose={() => setSelectedStudentForReport(null)}
            onPrint={() => {
              showToast(`Printing Report Card for ${selectedStudentForReport.student.firstName}`, 'success');
              window.print();
            }}
            signatories={{
              leftTitle: 'Class Teacher / Evaluator',
              centerTitle: 'Exam Controller',
              rightTitle: schoolProfile.principalName || 'Principal'
            }}
          >
            <div className="space-y-4">
              {/* Student Metadata Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Student Name</span>
                  <p className="font-extrabold text-slate-900 dark:text-white">
                    {selectedStudentForReport.student.firstName} {selectedStudentForReport.student.lastName}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Class & Section</span>
                  <p className="font-bold text-slate-800 dark:text-slate-200">
                    {selectedStudentForReport.student.className}-{selectedStudentForReport.student.section}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Roll Number</span>
                  <p className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {selectedStudentForReport.student.rollNumber}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Admission No</span>
                  <p className="font-mono font-bold text-slate-700 dark:text-slate-300">
                    {selectedStudentForReport.student.admissionNo}
                  </p>
                </div>
              </div>

              {/* Subject Marks Table */}
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-100 dark:bg-slate-800 font-bold uppercase text-[11px] text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
                    <tr>
                      <th className="p-3">Subject Name</th>
                      <th className="p-3 text-center">Max Marks</th>
                      <th className="p-3 text-center">Pass Marks</th>
                      <th className="p-3 text-center">Marks Obtained</th>
                      <th className="p-3 text-center">Subject Grade</th>
                      <th className="p-3 text-right">Evaluation Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-sans">
                    {Object.entries(selectedStudentForReport.scores).map(([subj, score]) => {
                      const gradeInfo = getGrade(score as any);
                      const isPass = (score as number) >= 35;
                      return (
                        <tr key={subj} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                          <td className="p-3 font-semibold text-slate-900 dark:text-white">{subj}</td>
                          <td className="p-3 text-center font-mono text-slate-500">100</td>
                          <td className="p-3 text-center font-mono text-slate-500">35</td>
                          <td className="p-3 text-center font-mono font-black text-indigo-600 dark:text-indigo-400">
                            {score as any}
                          </td>
                          <td className="p-3 text-center font-mono font-bold">
                            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                              {gradeInfo.grade}
                            </span>
                          </td>
                          <td className="p-3 text-right font-bold">
                            <span className={`text-[11px] ${isPass ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'}`}>
                              {isPass ? 'PASSED' : 'NEEDS IMPROVEMENT'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Summary Performance Metric Banner */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-gradient-to-r from-indigo-50 via-blue-50 to-indigo-50 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-indigo-950/60 border border-indigo-200 dark:border-indigo-800">
                <div>
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                    Overall Academic Standing
                  </span>
                  <p className="text-xl font-black text-slate-900 dark:text-white">
                    Grade {selectedStudentForReport.grade}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Outstanding Performance</p>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                    Aggregate Percentage
                  </span>
                  <p className="text-xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                    {selectedStudentForReport.avg}%
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Total 500 Max Scale</p>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                    Result Status
                  </span>
                  <p className="text-xl font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle className="w-5 h-5" />
                    PROMOTED
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Board Standard Verified</p>
                </div>
              </div>

              {/* Grading Scale Legend */}
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 text-[10px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-slate-700 dark:text-slate-300">Grading Scale:</span>
                <span>A+ (90-100%) Outstanding</span>
                <span>A (80-89%) Excellent</span>
                <span>B+ (70-79%) Very Good</span>
                <span>B (60-69%) Good</span>
                <span>C (50-59%) Satisfactory</span>
                <span>D (35-49%) Pass</span>
              </div>
            </div>
          </PrintableSlipWrapper>
        </Modal>
      )}


      {/* SCHEDULE NEW EXAM MODAL */}
      {isNewExamModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-lg rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-600" />
                Schedule New Examination
              </h3>
              <button
                onClick={() => setIsNewExamModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateExamSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Examination Title *
                </label>
                <input
                  type="text"
                  required
                  value={newExamForm.name}
                  onChange={(e) => setNewExamForm({ ...newExamForm, name: e.target.value })}
                  placeholder="e.g. Annual Term Final Exam 2026"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Target Class
                  </label>
                  <select
                    value={newExamForm.className}
                    onChange={(e) => setNewExamForm({ ...newExamForm, className: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none"
                  >
                    <option value="Class 9">Class 9</option>
                    <option value="Class 10">Class 10</option>
                    <option value="Class 11">Class 11</option>
                    <option value="Class 12">Class 12</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Exam Type
                  </label>
                  <select
                    value={newExamForm.examType}
                    onChange={(e) => setNewExamForm({ ...newExamForm, examType: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none"
                  >
                    <option value="Mid-Term">Mid-Term Exam</option>
                    <option value="Final">Final Examination</option>
                    <option value="Unit Test">Unit Test / Assessment</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={newExamForm.startDate}
                    onChange={(e) => setNewExamForm({ ...newExamForm, startDate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={newExamForm.endDate}
                    onChange={(e) => setNewExamForm({ ...newExamForm, endDate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewExamModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Schedule Exam (Press Enter)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
