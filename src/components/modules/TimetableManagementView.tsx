import React, { useState } from 'react';
import {
  Calendar,
  Plus,
  Clock,
  Users,
  BookOpen,
  Layers,
  Edit,
  Trash2,
  Grid,
  List,
  Search,
  Sparkles,
  CheckCircle2,
  X
} from 'lucide-react';
import { TimetableSlot } from '../../types';
import { initialTimetable, initialClasses, initialTeachers, initialSubjects } from '../../data/mockDatabase';

interface TimetableProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const TimetableManagementView: React.FC<TimetableProps> = ({ showToast }) => {
  const [timetableList, setTimetableList] = useState<TimetableSlot[]>(initialTimetable);
  const [selectedClassId, setSelectedClassId] = useState<string>('cls-10a');
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [viewMode, setViewMode] = useState<'daily' | 'weekly' | 'teacher'>('daily');
  const [searchTeacher, setSearchTeacher] = useState<string>('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState<TimetableSlot | null>(null);
  const [formData, setFormData] = useState<{
    classId: string;
    day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
    period: number;
    startTime: string;
    endTime: string;
    subjectName: string;
    teacherName: string;
    roomNumber: string;
  }>({
    classId: 'cls-10a',
    day: 'Monday',
    period: 1,
    startTime: '08:30 AM',
    endTime: '09:20 AM',
    subjectName: 'Physics',
    teacherName: 'Prof. Robert Langdon',
    roomNumber: 'R-101'
  });

  const days: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday')[] = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday'
  ];

  const currentClass = initialClasses.find(c => c.id === selectedClassId) || initialClasses[0];

  // Filter slots for daily view
  const slotsForSelectedDay = timetableList
    .filter(t => t.classId === selectedClassId && t.day === selectedDay)
    .sort((a, b) => a.period - b.period);

  // Open modal for adding
  const handleOpenAddModal = () => {
    setEditingSlot(null);
    setFormData({
      classId: selectedClassId,
      day: selectedDay as any,
      period: (slotsForSelectedDay.length > 0 ? slotsForSelectedDay[slotsForSelectedDay.length - 1].period + 1 : 1),
      startTime: '08:30 AM',
      endTime: '09:20 AM',
      subjectName: 'Physics',
      teacherName: 'Prof. Robert Langdon',
      roomNumber: currentClass.roomNumber || 'R-101'
    });
    setIsModalOpen(true);
  };

  // Open modal for editing
  const handleOpenEditModal = (slot: TimetableSlot) => {
    setEditingSlot(slot);
    setFormData({
      classId: slot.classId,
      day: slot.day,
      period: slot.period,
      startTime: slot.startTime,
      endTime: slot.endTime,
      subjectName: slot.subjectName,
      teacherName: slot.teacherName,
      roomNumber: slot.roomNumber
    });
    setIsModalOpen(true);
  };

  // Save period slot
  const handleSaveSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subjectName || !formData.teacherName) {
      showToast('Please fill in required subject and teacher details', 'error');
      return;
    }

    if (editingSlot) {
      setTimetableList(prev =>
        prev.map(item => (item.id === editingSlot.id ? { ...item, ...formData } : item))
      );
      showToast(`Period ${formData.period} updated successfully!`, 'success');
    } else {
      const newSlot: TimetableSlot = {
        id: `tt-${Date.now()}`,
        ...formData
      };
      setTimetableList(prev => [...prev, newSlot]);
      showToast(`New Period ${formData.period} slot added to schedule!`, 'success');
    }

    setIsModalOpen(false);
  };

  // Delete period slot
  const handleDeleteSlot = (id: string) => {
    if (window.confirm('Are you sure you want to remove this period slot from timetable?')) {
      setTimetableList(prev => prev.filter(item => item.id !== id));
      showToast('Period slot deleted from schedule', 'info');
    }
  };

  // Auto-Generate Default Schedule
  const handleAutoGenerate = () => {
    const defaultSubjects = ['Physics', 'Advanced Mathematics', 'Chemistry', 'Computer Science & AI', 'English Literature'];
    const defaultTeachers = ['Prof. Robert Langdon', 'Dr. Evelyn Reed', 'Prof. Amanda Clarke', 'David Sterling', 'Michael Chang'];

    const newGeneratedSlots: TimetableSlot[] = defaultSubjects.map((sub, index) => ({
      id: `tt-gen-${Date.now()}-${index}`,
      classId: selectedClassId,
      day: selectedDay as any,
      period: index + 1,
      startTime: index === 0 ? '08:30 AM' : index === 1 ? '09:20 AM' : index === 2 ? '10:30 AM' : index === 3 ? '11:20 AM' : '01:00 PM',
      endTime: index === 0 ? '09:20 AM' : index === 1 ? '10:10 AM' : index === 2 ? '11:20 AM' : index === 3 ? '12:10 PM' : '01:50 PM',
      subjectName: sub,
      teacherName: defaultTeachers[index % defaultTeachers.length],
      roomNumber: currentClass.roomNumber || 'R-101'
    }));

    setTimetableList(prev => [
      ...prev.filter(t => !(t.classId === selectedClassId && t.day === selectedDay)),
      ...newGeneratedSlots
    ]);

    showToast(`Default schedule generated for ${selectedDay}!`, 'success');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            Class Schedule & Timetable Management
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage period timings, classroom allocation, and teacher timetable schedules.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleAutoGenerate}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Auto-Fill Schedule
          </button>

          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-md transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Add Period Slot
          </button>
        </div>
      </div>

      {/* View Mode & Filter Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Class Select */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase">Class:</span>
            <select
              value={selectedClassId}
              onChange={e => setSelectedClassId(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {initialClasses.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}-{c.section} ({c.roomNumber})
                </option>
              ))}
            </select>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('daily')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                viewMode === 'daily'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              Daily View
            </button>
            <button
              onClick={() => setViewMode('weekly')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                viewMode === 'weekly'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              Weekly Matrix
            </button>
          </div>
        </div>

        {/* Day Pills (for Daily View) */}
        {viewMode === 'daily' && (
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg overflow-x-auto">
            {days.map(d => (
              <button
                key={d}
                onClick={() => setSelectedDay(d)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all whitespace-nowrap ${
                  selectedDay === d
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* DAILY PERIOD SLOTS GRID VIEW */}
      {viewMode === 'daily' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase px-1">
            <span>
              {currentClass.name}-{currentClass.section} • Schedule for {selectedDay}
            </span>
            <span>Total Periods: {slotsForSelectedDay.length}</span>
          </div>

          {slotsForSelectedDay.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-dashed border-slate-300 dark:border-slate-800 text-center space-y-3">
              <Clock className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">
                No periods scheduled for {selectedDay} yet
              </h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Click below to auto-generate a standard schedule or add period slots manually.
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleAutoGenerate}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-500 transition-colors shadow-xs"
                >
                  Auto-Fill Standard Schedule
                </button>
                <button
                  onClick={handleOpenAddModal}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold hover:bg-slate-200 transition-colors"
                >
                  Add Custom Period
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {slotsForSelectedDay.map(slot => (
                <div
                  key={slot.id}
                  className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between hover:border-indigo-500 transition-all group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 uppercase">
                        Period {slot.period}
                      </span>
                      <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleOpenEditModal(slot)}
                          className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-400 hover:text-indigo-600"
                          title="Edit Slot"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteSlot(slot.id)}
                          className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-400 hover:text-rose-600"
                          title="Delete Slot"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mt-1 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-indigo-500 shrink-0" />
                      <span>{slot.subjectName}</span>
                    </h3>

                    <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                      <p className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="font-mono text-slate-700 dark:text-slate-300 font-semibold">{slot.startTime} - {slot.endTime}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>Teacher: <strong>{slot.teacherName}</strong></span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>Room: <strong>{slot.roomNumber}</strong></span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* WEEKLY MATRIX TABLE VIEW */}
      {viewMode === 'weekly' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              {currentClass.name}-{currentClass.section} Weekly Timetable Matrix
            </h3>
            <span className="text-[11px] text-slate-400">Room: {currentClass.roomNumber}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-bold uppercase border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="px-4 py-3 border-r border-slate-200 dark:border-slate-700 w-28">Day / Period</th>
                  {[1, 2, 3, 4, 5].map(p => (
                    <th key={p} className="px-4 py-3 border-r border-slate-200 dark:border-slate-700 text-center">
                      Period {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-800">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(d => (
                  <tr key={d} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="px-4 py-3 font-bold text-slate-800 dark:text-slate-200 bg-slate-50/80 dark:bg-slate-800/80 border-r border-slate-200 dark:border-slate-700">
                      {d}
                    </td>
                    {[1, 2, 3, 4, 5].map(p => {
                      const slot = timetableList.find(t => t.classId === selectedClassId && t.day === d && t.period === p);
                      return (
                        <td key={p} className="px-3 py-3 border-r border-slate-100 dark:border-slate-800/60 align-top">
                          {slot ? (
                            <div className="p-2 bg-indigo-50/60 dark:bg-indigo-950/40 rounded-lg border border-indigo-100 dark:border-indigo-900/50 space-y-0.5">
                              <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 block">
                                {slot.subjectName}
                              </span>
                              <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate">
                                {slot.teacherName}
                              </span>
                              <span className="text-[9px] font-mono text-slate-400 block">
                                {slot.startTime}
                              </span>
                            </div>
                          ) : (
                            <span className="text-[11px] text-slate-300 dark:text-slate-600 block text-center py-2">
                              - Free -
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ADD / EDIT PERIOD SLOT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-600" />
                {editingSlot ? 'Edit Period Slot' : 'Add New Period Slot'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSlot} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Day</label>
                  <select
                    value={formData.day}
                    onChange={e => setFormData({ ...formData, day: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  >
                    {days.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Period No.</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={formData.period}
                    onChange={e => setFormData({ ...formData, period: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Start Time</label>
                  <input
                    type="text"
                    value={formData.startTime}
                    onChange={e => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                    placeholder="08:30 AM"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">End Time</label>
                  <input
                    type="text"
                    value={formData.endTime}
                    onChange={e => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                    placeholder="09:20 AM"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Subject Name</label>
                <input
                  type="text"
                  value={formData.subjectName}
                  onChange={e => setFormData({ ...formData, subjectName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  placeholder="e.g. Physics"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Teacher Assigned</label>
                <input
                  type="text"
                  value={formData.teacherName}
                  onChange={e => setFormData({ ...formData, teacherName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  placeholder="e.g. Prof. Robert Langdon"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Room / Venue</label>
                <input
                  type="text"
                  value={formData.roomNumber}
                  onChange={e => setFormData({ ...formData, roomNumber: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  placeholder="e.g. R-101 or Lab-301"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-md"
                >
                  Save Schedule Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
