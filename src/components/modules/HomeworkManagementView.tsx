import React, { useState } from 'react';
import {
  BookMarked,
  Plus,
  Search,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Paperclip,
  Users,
  Award,
  Edit,
  Trash2,
  X,
  ExternalLink,
  Send,
  Filter
} from 'lucide-react';
import { Homework, HomeworkSubmission } from '../../types';
import { initialHomework, initialHomeworkSubmissions, initialClasses, initialSubjects } from '../../data/mockDatabase';
import { useAuth } from '../../context/AuthContext';

interface HomeworkProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const HomeworkManagementView: React.FC<HomeworkProps> = ({ showToast }) => {
  const { activeRole, user } = useAuth();
  const [homeworkList, setHomeworkList] = useState<Homework[]>(initialHomework);
  const [submissionsList, setSubmissionsList] = useState<HomeworkSubmission[]>(initialHomeworkSubmissions);

  // Filters
  const [selectedClassId, setSelectedClassId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [editingHomework, setEditingHomework] = useState<Homework | null>(null);

  const [selectedHomeworkForSubmissions, setSelectedHomeworkForSubmissions] = useState<Homework | null>(null);
  const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState<boolean>(false);

  const [isSubmitAssignmentModalOpen, setIsSubmitAssignmentModalOpen] = useState<boolean>(false);
  const [assignmentToSubmit, setAssignmentToSubmit] = useState<Homework | null>(null);

  // Forms
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    classId: 'cls-10a',
    className: 'Class 10-A',
    subjectName: 'Physics',
    teacherName: user?.name || 'Prof. Robert Langdon',
    assignedDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    attachmentUrl: ''
  });

  const [submissionFormData, setSubmissionFormData] = useState({
    content: '',
    fileUrl: ''
  });

  const [gradingState, setGradingState] = useState<{ [subId: string]: { marks: number; remarks: string } }>({});

  // Filtered list
  const filteredHomework = homeworkList.filter(hw => {
    const matchesClass = selectedClassId === 'all' || hw.classId === selectedClassId;
    const matchesSearch =
      hw.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hw.subjectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hw.teacherName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesClass && matchesSearch;
  });

  // Open Create Modal
  const handleOpenAddModal = () => {
    setEditingHomework(null);
    setFormData({
      title: '',
      description: '',
      classId: 'cls-10a',
      className: 'Class 10-A',
      subjectName: 'Physics',
      teacherName: user?.name || 'Prof. Robert Langdon',
      assignedDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      attachmentUrl: ''
    });
    setIsAddModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEditModal = (hw: Homework) => {
    setEditingHomework(hw);
    setFormData({
      title: hw.title,
      description: hw.description,
      classId: hw.classId,
      className: hw.className,
      subjectName: hw.subjectName,
      teacherName: hw.teacherName,
      assignedDate: hw.assignedDate,
      dueDate: hw.dueDate,
      attachmentUrl: hw.attachmentUrl || ''
    });
    setIsAddModalOpen(true);
  };

  // Save Homework
  const handleSaveHomework = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      showToast('Please enter title and instructions', 'error');
      return;
    }

    const matchedClass = initialClasses.find(c => c.id === formData.classId);
    const classNameToUse = matchedClass ? `${matchedClass.name}-${matchedClass.section}` : formData.className;

    if (editingHomework) {
      setHomeworkList(prev =>
        prev.map(item =>
          item.id === editingHomework.id
            ? {
                ...item,
                ...formData,
                className: classNameToUse
              }
            : item
        )
      );
      showToast('Assignment updated successfully!', 'success');
    } else {
      const newHw: Homework = {
        id: `hw-${Date.now()}`,
        ...formData,
        className: classNameToUse,
        teacherId: 'tch-1',
        totalSubmissions: 0
      };
      setHomeworkList(prev => [newHw, ...prev]);
      showToast('New homework assigned to class successfully!', 'success');
    }

    setIsAddModalOpen(false);
  };

  // Delete Homework
  const handleDeleteHomework = (id: string) => {
    if (window.confirm('Are you sure you want to delete this homework assignment?')) {
      setHomeworkList(prev => prev.filter(h => h.id !== id));
      setSubmissionsList(prev => prev.filter(s => s.homeworkId !== id));
      showToast('Assignment removed', 'info');
    }
  };

  // Open Submissions List Modal
  const handleViewSubmissions = (hw: Homework) => {
    setSelectedHomeworkForSubmissions(hw);
    setIsSubmissionModalOpen(true);
  };

  // Grade student submission
  const handleGradeSubmission = (submissionId: string) => {
    const gradeInfo = gradingState[submissionId];
    if (!gradeInfo) return;

    setSubmissionsList(prev =>
      prev.map(sub =>
        sub.id === submissionId
          ? {
              ...sub,
              marksObtained: gradeInfo.marks,
              teacherRemarks: gradeInfo.remarks,
              status: 'Evaluated'
            }
          : sub
      )
    );

    showToast('Student homework evaluated and marks saved!', 'success');
  };

  // Open Submit Modal (For Student / Testing)
  const handleOpenSubmitModal = (hw: Homework) => {
    setAssignmentToSubmit(hw);
    setSubmissionFormData({ content: '', fileUrl: '' });
    setIsSubmitAssignmentModalOpen(true);
  };

  // Submit Homework Solution
  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignmentToSubmit) return;
    if (!submissionFormData.content) {
      showToast('Please enter your submission text or explanation', 'error');
      return;
    }

    const newSubmission: HomeworkSubmission = {
      id: `hws-${Date.now()}`,
      homeworkId: assignmentToSubmit.id,
      studentId: user?.id || 'std-1',
      studentName: user?.name || 'Ethan Hunt',
      rollNumber: '10A-01',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      content: submissionFormData.content,
      fileUrl: submissionFormData.fileUrl || undefined,
      status: 'Submitted'
    };

    setSubmissionsList(prev => [newSubmission, ...prev]);

    // Update totalSubmissions count
    setHomeworkList(prev =>
      prev.map(h =>
        h.id === assignmentToSubmit.id
          ? { ...h, totalSubmissions: h.totalSubmissions + 1 }
          : h
      )
    );

    showToast('Your homework has been submitted successfully!', 'success');
    setIsSubmitAssignmentModalOpen(false);
  };

  const isTeacherOrAdmin = ['Super Admin', 'School Admin', 'Principal', 'Teacher'].includes(activeRole);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <BookMarked className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            Homework & Assignments Module
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Create, assign, submit, and grade coursework assignments and homework.
          </p>
        </div>

        {isTeacherOrAdmin && (
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-md transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Assign New Homework
          </button>
        )}
      </div>

      {/* Overview Metric Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Total Assignments</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">{homeworkList.length}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Submissions Received</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">{submissionsList.length}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Pending Review</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">
              {submissionsList.filter(s => s.status === 'Submitted').length}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Graded Homeworks</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">
              {submissionsList.filter(s => s.status === 'Evaluated').length}
            </p>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-[240px]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by assignment title, subject or teacher..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-500 uppercase">Class:</span>
          <select
            value={selectedClassId}
            onChange={e => setSelectedClassId(e.target.value)}
            className="bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Classes</option>
            {initialClasses.map(c => (
              <option key={c.id} value={c.id}>
                {c.name}-{c.section}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Homework Cards List */}
      {filteredHomework.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-dashed border-slate-300 dark:border-slate-800 text-center space-y-3">
          <BookMarked className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">
            No Homework Assignments Found
          </h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try adjusting your search query or class filter, or assign a new homework.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredHomework.map(hw => {
            const hasSubmitted = submissionsList.some(s => s.homeworkId === hw.id && s.studentId === (user?.id || 'std-1'));
            const isOverdue = new Date(hw.dueDate) < new Date();

            return (
              <div
                key={hw.id}
                className="bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between hover:border-indigo-500/80 transition-all space-y-4 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 uppercase">
                      {hw.className} • {hw.subjectName}
                    </span>

                    <div className="flex items-center gap-1">
                      {isOverdue ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
                          Due Expired
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                          Active
                        </span>
                      )}

                      {isTeacherOrAdmin && (
                        <div className="flex items-center gap-1 ml-2">
                          <button
                            onClick={() => handleOpenEditModal(hw)}
                            className="p-1 text-slate-400 hover:text-indigo-600 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                            title="Edit Homework"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteHomework(hw.id)}
                            className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                            title="Delete Homework"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {hw.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                    {hw.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-2 gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Assigned: <strong>{hw.assignedDate}</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>Due: <strong className="text-amber-600 dark:text-amber-400">{hw.dueDate}</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5 col-span-2">
                      <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Teacher: <strong>{hw.teacherName}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                  {hw.attachmentUrl ? (
                    <a
                      href={hw.attachmentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <Paperclip className="w-3.5 h-3.5" />
                      Attachment PDF
                    </a>
                  ) : (
                    <span className="text-[11px] text-slate-400">No Attachment</span>
                  )}

                  <div className="flex items-center gap-2">
                    {isTeacherOrAdmin ? (
                      <button
                        onClick={() => handleViewSubmissions(hw)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 text-xs font-bold rounded-lg transition-all"
                      >
                        <Users className="w-3.5 h-3.5" />
                        Submissions ({submissionsList.filter(s => s.homeworkId === hw.id).length})
                      </button>
                    ) : (
                      <button
                        onClick={() => handleOpenSubmitModal(hw)}
                        disabled={hasSubmitted}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                          hasSubmitted
                            ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 cursor-default'
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs active:scale-95'
                        }`}
                      >
                        {hasSubmitted ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Submitted
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            Submit Homework
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CREATE / EDIT HOMEWORK MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-lg p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookMarked className="w-5 h-5 text-indigo-600" />
                {editingHomework ? 'Edit Homework Assignment' : 'Assign New Coursework Homework'}
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveHomework} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Homework Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Chapter 4 Newton's Laws & Friction Problems"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Class</label>
                  <select
                    value={formData.classId}
                    onChange={e => setFormData({ ...formData, classId: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  >
                    {initialClasses.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.name}-{c.section}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Subject</label>
                  <input
                    type="text"
                    value={formData.subjectName}
                    onChange={e => setFormData({ ...formData, subjectName: e.target.value })}
                    placeholder="e.g. Physics"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Assigned Date</label>
                  <input
                    type="date"
                    value={formData.assignedDate}
                    onChange={e => setFormData({ ...formData, assignedDate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Due Date</label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Instructions / Description</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Provide detailed instructions, exercise questions or pages to complete..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Attachment / Reference URL (Optional)</label>
                <input
                  type="url"
                  value={formData.attachmentUrl}
                  onChange={e => setFormData({ ...formData, attachmentUrl: e.target.value })}
                  placeholder="https://example.com/worksheet.pdf"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-md"
                >
                  Publish Homework
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW SUBMISSIONS MODAL */}
      {isSubmissionModalOpen && selectedHomeworkForSubmissions && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-2xl p-6 space-y-4 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 shrink-0">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600" />
                  Student Submissions — {selectedHomeworkForSubmissions.title}
                </h3>
                <p className="text-xs text-slate-500">
                  Class: {selectedHomeworkForSubmissions.className} • Subject: {selectedHomeworkForSubmissions.subjectName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsSubmissionModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-1">
              {submissionsList.filter(s => s.homeworkId === selectedHomeworkForSubmissions.id).length === 0 ? (
                <div className="text-center py-8 text-slate-400 space-y-2">
                  <Clock className="w-8 h-8 mx-auto text-slate-300" />
                  <p className="text-xs font-bold">No submissions received yet for this assignment.</p>
                </div>
              ) : (
                submissionsList
                  .filter(s => s.homeworkId === selectedHomeworkForSubmissions.id)
                  .map(sub => (
                    <div
                      key={sub.id}
                      className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/80 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                            {sub.studentName} <span className="text-xs font-normal text-slate-400">({sub.rollNumber})</span>
                          </h4>
                          <span className="text-[10px] text-slate-400 font-mono">Submitted: {sub.submittedAt}</span>
                        </div>

                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                            sub.status === 'Evaluated'
                              ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border-emerald-200'
                              : 'bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 border-amber-200'
                          }`}
                        >
                          {sub.status}
                        </span>
                      </div>

                      <p className="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                        {sub.content}
                      </p>

                      {sub.fileUrl && (
                        <a
                          href={sub.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
                        >
                          <Paperclip className="w-3.5 h-3.5" />
                          View Submitted Document
                        </a>
                      )}

                      {/* Grading Input Box */}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleGradeSubmission(sub.id);
                        }}
                        className="pt-2 border-t border-slate-200 dark:border-slate-700/60 grid grid-cols-1 sm:grid-cols-3 gap-2 items-center"
                      >
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">Marks (Out of 10)</label>
                          <input
                            type="number"
                            max={10}
                            min={0}
                            defaultValue={sub.marksObtained ?? 10}
                            onChange={e =>
                              setGradingState({
                                ...gradingState,
                                [sub.id]: {
                                  marks: Number(e.target.value),
                                  remarks: gradingState[sub.id]?.remarks || sub.teacherRemarks || 'Good effort!'
                                }
                              })
                            }
                            className="w-full px-2 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded text-xs outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">Teacher Remarks</label>
                          <input
                            type="text"
                            defaultValue={sub.teacherRemarks || 'Good work!'}
                            onChange={e =>
                              setGradingState({
                                ...gradingState,
                                [sub.id]: {
                                  marks: gradingState[sub.id]?.marks ?? sub.marksObtained ?? 10,
                                  remarks: e.target.value
                                }
                              })
                            }
                            className="w-full px-2 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded text-xs outline-none"
                          />
                        </div>

                        <div className="sm:text-right pt-2 sm:pt-4">
                          <button
                            type="submit"
                            className="w-full sm:w-auto px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-xs font-bold shadow-xs transition-colors cursor-pointer"
                          >
                            Save Grade (Enter)
                          </button>
                        </div>
                      </form>
                    </div>
                  ))
              )}
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-right shrink-0">
              <button
                type="button"
                onClick={() => setIsSubmissionModalOpen(false)}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold hover:bg-slate-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STUDENT SUBMIT ASSIGNMENT MODAL */}
      {isSubmitAssignmentModalOpen && assignmentToSubmit && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Send className="w-5 h-5 text-indigo-600" />
                Submit Homework Solution
              </h3>
              <button
                type="button"
                onClick={() => setIsSubmitAssignmentModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 bg-indigo-50 dark:bg-indigo-950/60 rounded-lg border border-indigo-100 dark:border-indigo-900 text-xs text-indigo-900 dark:text-indigo-200 space-y-1">
              <p className="font-bold">{assignmentToSubmit.title}</p>
              <p className="text-[11px] opacity-80">Subject: {assignmentToSubmit.subjectName} • Due: {assignmentToSubmit.dueDate}</p>
            </div>

            <form onSubmit={handleStudentSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Solution Steps / Notes</label>
                <textarea
                  rows={4}
                  value={submissionFormData.content}
                  onChange={e => setSubmissionFormData({ ...submissionFormData, content: e.target.value })}
                  placeholder="Type your answer, solution breakdown or notes here..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Attachment PDF / Image URL (Optional)</label>
                <input
                  type="url"
                  value={submissionFormData.fileUrl}
                  onChange={e => setSubmissionFormData({ ...submissionFormData, fileUrl: e.target.value })}
                  placeholder="https://example.com/my_solution.pdf"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsSubmitAssignmentModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-md"
                >
                  Confirm & Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
