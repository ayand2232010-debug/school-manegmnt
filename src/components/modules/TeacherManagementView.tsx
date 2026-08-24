import React, { useState } from 'react';
import {
  Users,
  Plus,
  Search,
  BookOpen,
  DollarSign,
  Mail,
  Phone,
  Award,
  Edit,
  Trash2,
  CalendarCheck,
  Briefcase,
  Upload,
  Paperclip,
  X,
  CheckCircle2
} from 'lucide-react';
import { Teacher } from '../../types';
import { initialTeachers } from '../../data/mockDatabase';
import { Modal } from '../common/Modal';

interface TeacherProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const TeacherManagementView: React.FC<TeacherProps> = ({ showToast }) => {
  const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: 'Male' as any,
    dob: '1985-05-15',
    qualification: '',
    experienceYears: 5,
    designation: 'Senior Faculty',
    subjectsAssigned: ['Physics'],
    classTeacherOf: 'Class 10-A',
    basicSalary: 6000,
    address: '',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    status: 'Active' as any
  });

  const handleTeacherPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPG, PNG, WEBP)', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setFormData(prev => ({ ...prev, photoUrl: result }));
        showToast('Teacher photo attached successfully!', 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email) {
      showToast('Please fill in required fields', 'error');
      return;
    }

    if (selectedTeacher) {
      setTeachers(prev => prev.map(t => (t.id === selectedTeacher.id ? { ...t, ...formData } : t)));
      showToast('Teacher profile updated', 'success');
    } else {
      const newTch: Teacher = {
        id: `tch-${Date.now()}`,
        employeeId: `EMP-TCH-${Math.floor(10 + Math.random() * 90)}`,
        joinDate: new Date().toISOString().split('T')[0],
        ...formData
      };
      setTeachers(prev => [newTch, ...prev]);
      showToast('New faculty member registered successfully!', 'success');
    }

    setIsModalOpen(false);
  };

  const filteredTeachers = teachers.filter(t =>
    t.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.designation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            Teacher & Faculty Management
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage academic educators, designations, qualification credentials, salary baselines, and subject allocations.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedTeacher(null);
            setFormData({
              firstName: '',
              lastName: '',
              email: '',
              phone: '',
              gender: 'Male',
              dob: '1985-05-15',
              qualification: 'M.Sc. Physics',
              experienceYears: 6,
              designation: 'Senior Faculty',
              subjectsAssigned: ['Physics'],
              classTeacherOf: 'Class 10-A',
              basicSalary: 6200,
              address: 'Campus Faculty Quarters',
              photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
              status: 'Active'
            });
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Faculty Member
        </button>
      </div>

      {/* Grid of Teacher Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTeachers.map(tch => (
          <div
            key={tch.id}
            className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between hover:shadow-md transition-all"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={tch.photoUrl}
                  alt={tch.firstName}
                  className="w-14 h-14 rounded-xl object-cover ring-2 ring-emerald-500/20"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {tch.firstName} {tch.lastName}
                    </h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-600 border border-emerald-200 dark:border-emerald-800">
                      {tch.employeeId}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {tch.designation}
                  </p>
                  <span className="inline-block mt-1 text-[10px] text-blue-600 dark:text-blue-400 font-semibold bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded">
                    {tch.classTeacherOf ? `Class Teacher: ${tch.classTeacherOf}` : 'Subject Teacher'}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs border-t border-slate-100 dark:border-slate-800 pt-3">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-400">Qualification:</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200 truncate max-w-[180px]">
                    {tch.qualification}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-400">Experience:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {tch.experienceYears} Years
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-400">Assigned Subjects:</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {tch.subjectsAssigned.join(', ')}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-400">Monthly Base Salary:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                    ${tch.basicSalary.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-400">
                Joined: {tch.joinDate}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedTeacher(tch);
                    setFormData({
                      firstName: tch.firstName,
                      lastName: tch.lastName,
                      email: tch.email,
                      phone: tch.phone,
                      gender: tch.gender,
                      dob: tch.dob,
                      qualification: tch.qualification,
                      experienceYears: tch.experienceYears,
                      designation: tch.designation,
                      subjectsAssigned: tch.subjectsAssigned,
                      classTeacherOf: tch.classTeacherOf || '',
                      basicSalary: tch.basicSalary,
                      address: tch.address,
                      photoUrl: tch.photoUrl,
                      status: tch.status
                    });
                    setIsModalOpen(true);
                  }}
                  className="px-3 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded text-xs font-bold"
                >
                  Edit Profile
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Teacher Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedTeacher ? 'Edit Teacher Information' : 'Add New Teacher / Educator'}
        maxWidth="3xl"
      >
        <form onSubmit={handleSaveTeacher} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                First Name *
              </label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Last Name *
              </label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Designation
              </label>
              <input
                type="text"
                value={formData.designation}
                onChange={e => setFormData({ ...formData, designation: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Base Salary ($/month)
              </label>
              <input
                type="number"
                value={formData.basicSalary}
                onChange={e => setFormData({ ...formData, basicSalary: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
              />
            </div>
          </div>

          {/* Teacher Photo File Attachment Block */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Paperclip className="w-4 h-4 text-emerald-500" />
                Faculty Photo Attachment (Upload File)
              </span>
              <span className="text-[11px] font-normal text-slate-400">Attach photo file from device</span>
            </label>

            <div className="bg-slate-50 dark:bg-slate-800/80 p-3.5 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="relative group shrink-0">
                  <img
                    src={formData.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'}
                    alt="Faculty Photo"
                    className="w-16 h-16 rounded-xl object-cover border-2 border-white dark:border-slate-700 shadow-sm bg-slate-200 dark:bg-slate-900"
                  />
                  {formData.photoUrl && (
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, photoUrl: '' }))}
                      className="absolute -top-2 -right-2 bg-rose-600 hover:bg-rose-500 text-white p-1 rounded-full shadow-md hover:scale-110"
                      title="Remove Attachment"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <div className="flex-1 w-full space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow-xs active:scale-95">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Attach Photo File</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleTeacherPhotoUpload}
                        className="hidden"
                      />
                    </label>

                    {formData.photoUrl && formData.photoUrl.startsWith('data:') ? (
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-200 dark:border-emerald-800">
                        <CheckCircle2 className="w-3.5 h-3.5" /> File Attached
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">No file attached yet</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Academic Qualification
            </label>
            <input
              type="text"
              value={formData.qualification}
              onChange={e => setFormData({ ...formData, qualification: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
            >
              Save Faculty Member
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
