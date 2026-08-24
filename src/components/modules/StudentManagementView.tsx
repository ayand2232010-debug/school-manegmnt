import React, { useState, useEffect } from 'react';
import {
  Search,
  Plus,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  GraduationCap,
  FileText,
  Upload,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  CheckCircle2,
  Award,
  ArrowRightLeft,
  Paperclip,
  X,
  Printer,
  CreditCard,
  Building2,
  QrCode,
  ShieldCheck
} from 'lucide-react';
import { Student } from '../../types';
import { initialStudents, initialClasses } from '../../data/mockDatabase';
import { Modal } from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import { PrintableSlipWrapper } from '../common/PrintableSlipWrapper';
import { SchoolSlipHeader } from '../common/SchoolSlipHeader';

interface StudentManagementProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const StudentManagementView: React.FC<StudentManagementProps> = ({ showToast }) => {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClassFilter, setSelectedClassFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileDocType, setProfileDocType] = useState<'slip' | 'idcard' | 'tc'>('slip');
  const [isTCModalOpen, setIsTCModalOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const { schoolProfile } = useAuth();

  // Form State for Add / Edit
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    gender: 'Male' as 'Male' | 'Female' | 'Other',
    dob: '2010-01-01',
    classId: 'cls-10a',
    className: 'Class 10',
    section: 'A',
    rollNumber: '10A-05',
    bloodGroup: 'O+',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    address: '',
    medicalInfo: '',
    status: 'Active' as any
  });

  useEffect(() => {
    fetch('/api/v1/students')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setStudents(data.data);
        }
      })
      .catch(() => {});
  }, []);

  const handlePhotoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPG, PNG, WEBP)', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('File is large, optimizing attachment...', 'info');
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setFormData(prev => ({ ...prev, photoUrl: result }));
        showToast('Photo attached successfully from file!', 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.parentName) {
      showToast('Please fill in required fields (Name & Parent Name)', 'error');
      return;
    }

    if (selectedStudent) {
      // Update
      fetch(`/api/v1/students/${selectedStudent.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
        .then(res => res.json())
        .then(resData => {
          if (resData.success) {
            setStudents(prev => prev.map(s => (s.id === selectedStudent.id ? { ...s, ...formData } : s)));
            showToast('Student profile updated successfully', 'success');
          }
        })
        .catch(() => {
          setStudents(prev => prev.map(s => (s.id === selectedStudent.id ? { ...s, ...formData } : s)));
          showToast('Student profile updated (Local)', 'success');
        });
    } else {
      // Create
      fetch('/api/v1/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
        .then(res => res.json())
        .then(resData => {
          if (resData.success) {
            setStudents(prev => [resData.data, ...prev]);
            showToast('New student admitted successfully!', 'success');
          }
        })
        .catch(() => {
          const newSt: Student = {
            id: `std-${Date.now()}`,
            admissionNo: `ADM-2026-${Math.floor(100 + Math.random() * 900)}`,
            admissionDate: new Date().toISOString().split('T')[0],
            ...formData
          };
          setStudents(prev => [newSt, ...prev]);
          showToast('New student admitted (Local)', 'success');
        });
    }

    setIsAddModalOpen(false);
    setSelectedStudent(null);
  };

  const handleDeleteStudent = (st: Student) => {
    setStudentToDelete(st);
  };

  const confirmDeleteStudent = () => {
    if (!studentToDelete) return;
    const target = studentToDelete;
    const id = target.id;
    const studentName = `${target.firstName} ${target.lastName}`;

    setStudents(prev => prev.filter(s => s.id !== id));
    showToast(`Student record for ${studentName} deleted`, 'info');
    setStudentToDelete(null);

    fetch(`/api/v1/students/${id}`, { method: 'DELETE' }).catch(() => {});
  };

  const handlePromoteStudent = (id: string) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === id) {
          const nextClass = s.className === 'Class 9' ? 'Class 10' : s.className === 'Class 10' ? 'Class 11' : 'Class 12';
          return { ...s, className: nextClass, status: 'Promoted' };
        }
        return s;
      })
    );
    showToast('Student promoted to next academic year!', 'success');
  };

  const openEditModal = (st: Student) => {
    setSelectedStudent(st);
    setFormData({
      firstName: st.firstName,
      lastName: st.lastName,
      email: st.email,
      gender: st.gender,
      dob: st.dob,
      classId: st.classId,
      className: st.className,
      section: st.section,
      rollNumber: st.rollNumber,
      bloodGroup: st.bloodGroup,
      photoUrl: st.photoUrl,
      parentName: st.parentName,
      parentPhone: st.parentPhone,
      parentEmail: st.parentEmail,
      address: st.address,
      medicalInfo: st.medicalInfo || '',
      status: st.status
    });
    setIsAddModalOpen(true);
  };

  const filteredStudents = students.filter(st => {
    const matchesQuery =
      st.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.admissionNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.parentName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesClass = selectedClassFilter === 'All' || st.className === selectedClassFilter;
    const matchesStatus = statusFilter === 'All' || st.status === statusFilter;

    return matchesQuery && matchesClass && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Module Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            Student Management & Admissions
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage student records, admission forms, parent details, roll allocation, promotions, and Transfer Certificates.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setSelectedStudent(null);
              setFormData({
                firstName: '',
                lastName: '',
                email: '',
                gender: 'Male',
                dob: '2010-01-01',
                classId: 'cls-10a',
                className: 'Class 10',
                section: 'A',
                rollNumber: `10A-${Math.floor(10 + Math.random() * 90)}`,
                bloodGroup: 'O+',
                photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
                parentName: '',
                parentPhone: '',
                parentEmail: '',
                address: '',
                medicalInfo: '',
                status: 'Active'
              });
              setIsAddModalOpen(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            New Admission
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by name, roll no, admission no..."
            className="w-full pl-9 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 rounded-lg text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedClassFilter}
              onChange={e => setSelectedClassFilter(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium px-3 py-2 outline-none"
            >
              <option value="All">All Classes</option>
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
              <option value="Class 11">Class 11</option>
              <option value="Class 12">Class 12</option>
            </select>
          </div>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium px-3 py-2 outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Promoted">Promoted</option>
            <option value="Transferred">Transferred</option>
          </select>

          <span className="text-xs text-slate-400 font-medium">
            Showing {filteredStudents.length} of {students.length}
          </span>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-6 py-3">Student Name</th>
                <th className="px-6 py-3">Roll / Admission No</th>
                <th className="px-6 py-3">Class & Section</th>
                <th className="px-6 py-3">Parent Details</th>
                <th className="px-6 py-3">Blood Group</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-800">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-400">
                    No student records found matching search filters.
                  </td>
                </tr>
              ) : (
                filteredStudents.map(st => (
                  <tr key={st.id} className="hover:bg-blue-50/30 dark:hover:bg-blue-950/20 transition-colors">
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={st.photoUrl}
                          alt=""
                          className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-300 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-slate-900 dark:text-slate-100">
                            {st.firstName} {st.lastName}
                          </div>
                          <div className="text-[10px] text-slate-400">{st.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-3 font-mono">
                      <div className="text-slate-800 dark:text-slate-200 font-bold">{st.rollNumber}</div>
                      <div className="text-[10px] text-slate-400">{st.admissionNo}</div>
                    </td>
                    <td className="px-6 py-3 font-semibold text-slate-700 dark:text-slate-300">
                      {st.className}-{st.section}
                    </td>
                    <td className="px-6 py-3">
                      <div className="text-slate-800 dark:text-slate-200 font-medium">{st.parentName}</div>
                      <div className="text-[10px] text-slate-400">{st.parentPhone}</div>
                    </td>
                    <td className="px-6 py-3 font-mono text-slate-600 dark:text-slate-400">
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold">
                        {st.bloodGroup}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          st.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : st.status === 'Promoted'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {st.status}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            setSelectedStudent(st);
                            setIsProfileModalOpen(true);
                          }}
                          className="p-1.5 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                          title="View Full Profile"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEditModal(st)}
                          className="p-1.5 text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                          title="Edit Student"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handlePromoteStudent(st.id)}
                          className="p-1.5 text-slate-500 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                          title="Promote Class"
                        >
                          <Award className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteStudent(st)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                          title="Delete Record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADMISSION & EDIT FORM MODAL */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={selectedStudent ? 'Edit Student Profile' : 'Student Admission Form 2026'}
        maxWidth="4xl"
      >
        <form onSubmit={handleSaveStudent} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                First Name *
              </label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none focus:border-blue-500"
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
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Student Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Gender
              </label>
              <select
                value={formData.gender}
                onChange={e => setFormData({ ...formData, gender: e.target.value as any })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Date of Birth
              </label>
              <input
                type="date"
                value={formData.dob}
                onChange={e => setFormData({ ...formData, dob: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Class & Section
              </label>
              <select
                value={formData.className}
                onChange={e => setFormData({ ...formData, className: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
              >
                <option value="Class 9">Class 9</option>
                <option value="Class 10">Class 10</option>
                <option value="Class 11">Class 11</option>
                <option value="Class 12">Class 12</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Roll Number
              </label>
              <input
                type="text"
                value={formData.rollNumber}
                onChange={e => setFormData({ ...formData, rollNumber: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Blood Group
              </label>
              <input
                type="text"
                value={formData.bloodGroup}
                onChange={e => setFormData({ ...formData, bloodGroup: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
              />
            </div>
          </div>

          {/* Student Photo File Attachment Block */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Paperclip className="w-4 h-4 text-blue-500" />
                Student Photo Attachment (Upload File)
              </span>
              <span className="text-[11px] font-normal text-slate-400">Attach photo from gallery or file system</span>
            </label>

            <div className="bg-slate-50 dark:bg-slate-800/80 p-3.5 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                {/* Thumbnail Preview */}
                <div className="relative group shrink-0">
                  <img
                    src={formData.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                    alt="Student Photo"
                    className="w-16 h-16 rounded-xl object-cover border-2 border-white dark:border-slate-700 shadow-sm bg-slate-200 dark:bg-slate-900"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';
                    }}
                  />
                  {formData.photoUrl && (
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, photoUrl: '' }))}
                      className="absolute -top-2 -right-2 bg-rose-600 hover:bg-rose-500 text-white p-1 rounded-full shadow-md transition-transform hover:scale-110"
                      title="Remove Attachment"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Upload Action */}
                <div className="flex-1 w-full space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-xs transition-all active:scale-95">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Choose Photo File Attachment</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoFileUpload}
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

                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Click button to select photo file (JPG, PNG, WEBP) from your mobile or PC device.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <h4 className="text-xs font-bold uppercase text-slate-500 mb-3">Parent & Guardian Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Parent Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.parentName}
                  onChange={e => setFormData({ ...formData, parentName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Parent Phone
                </label>
                <input
                  type="text"
                  value={formData.parentPhone}
                  onChange={e => setFormData({ ...formData, parentPhone: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Parent Email
                </label>
                <input
                  type="email"
                  value={formData.parentEmail}
                  onChange={e => setFormData({ ...formData, parentEmail: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Residential Address
            </label>
            <textarea
              rows={2}
              value={formData.address}
              onChange={e => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md"
            >
              {selectedStudent ? 'Save Changes' : 'Submit Admission'}
            </button>
          </div>
        </form>
      </Modal>

      {/* DETAILED STUDENT PROFILE, SLIP, ID CARD & TC MODAL */}
      {selectedStudent && (
        <Modal
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          title={`Student Official Records: ${selectedStudent.firstName} ${selectedStudent.lastName}`}
          maxWidth="3xl"
        >
          <div className="space-y-4">
            {/* Document Switcher Toolbar (Hidden in Print) */}
            <div className="flex items-center justify-between gap-2 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 print:hidden">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setProfileDocType('slip')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    profileDocType === 'slip'
                      ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  Official Admission Slip
                </button>
                <button
                  type="button"
                  onClick={() => setProfileDocType('idcard')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    profileDocType === 'idcard'
                      ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  Student ID Card
                </button>
                <button
                  type="button"
                  onClick={() => setProfileDocType('tc')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    profileDocType === 'tc'
                      ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  Transfer Certificate (TC)
                </button>
              </div>

              <span className="text-[10px] text-slate-400 font-mono hidden sm:inline px-2">
                Roll: {selectedStudent.rollNumber} | Adm: {selectedStudent.admissionNo}
              </span>
            </div>

            {/* DOCUMENT 1: ADMISSION & BIODATA SLIP */}
            {profileDocType === 'slip' && (
              <PrintableSlipWrapper
                title="Student Admission & Biodata Slip"
                subtitle="Official School Academic Record"
                documentNo={`ADM-${selectedStudent.admissionNo}`}
                date={selectedStudent.admissionDate || '2026-08-10'}
                badgeText={selectedStudent.status.toUpperCase()}
                badgeType="info"
                onClose={() => setIsProfileModalOpen(false)}
                onPrint={() => {
                  showToast(`Printing Admission Slip for ${selectedStudent.firstName}`, 'success');
                  window.print();
                }}
                signatories={{
                  leftTitle: 'Admission Officer',
                  centerTitle: 'School Registrar',
                  rightTitle: schoolProfile.principalName || 'Principal'
                }}
              >
                <div className="space-y-4">
                  {/* Photo & Basic Details Row */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <img
                      src={selectedStudent.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                      alt=""
                      className="w-24 h-24 rounded-xl object-cover ring-2 ring-blue-500/40 shrink-0 border-2 border-white dark:border-slate-800 shadow-xs"
                    />
                    <div className="flex-1 space-y-1 text-center sm:text-left">
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                          {selectedStudent.firstName} {selectedStudent.lastName}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                          {selectedStudent.gender}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        Class: <strong>{selectedStudent.className} (Section {selectedStudent.section})</strong> • Roll No: <strong className="font-mono">{selectedStudent.rollNumber}</strong>
                      </p>
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-slate-500 pt-1 font-mono">
                        <span>Admission No: <strong className="text-slate-800 dark:text-slate-200">{selectedStudent.admissionNo}</strong></span>
                        <span>• Blood Group: <strong className="text-rose-600">{selectedStudent.bloodGroup}</strong></span>
                        <span>• DOB: <strong>{selectedStudent.dob}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Guardian & Contact Info Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1.5">
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Guardian & Contact Information</span>
                      <p className="text-slate-800 dark:text-slate-200 font-bold flex items-center justify-between">
                        <span>Parent / Guardian:</span>
                        <span>{selectedStudent.parentName}</span>
                      </p>
                      <p className="text-slate-600 dark:text-slate-300 flex items-center justify-between">
                        <span>Contact Phone:</span>
                        <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{selectedStudent.parentPhone}</span>
                      </p>
                      <p className="text-slate-600 dark:text-slate-300 flex items-center justify-between">
                        <span>Parent Email:</span>
                        <span>{selectedStudent.parentEmail || 'N/A'}</span>
                      </p>
                      <p className="text-slate-600 dark:text-slate-300 flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800">
                        <span>Residential Address:</span>
                        <span className="text-right">{selectedStudent.address || 'Local City Campus Zone'}</span>
                      </p>
                    </div>

                    <div className="p-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1.5">
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Academic & Medical Profile</span>
                      <p className="text-slate-600 dark:text-slate-300 flex items-center justify-between">
                        <span>Session Enrollment:</span>
                        <span className="font-bold">{schoolProfile.academicSession || '2026-2027'}</span>
                      </p>
                      <p className="text-slate-600 dark:text-slate-300 flex items-center justify-between">
                        <span>Affiliated Board:</span>
                        <span className="font-bold">{schoolProfile.affiliatedBoard || 'CBSE Board'}</span>
                      </p>
                      <p className="text-slate-600 dark:text-slate-300 flex items-center justify-between">
                        <span>Medical Information:</span>
                        <span className="italic">{selectedStudent.medicalInfo || 'Cleared / Fit'}</span>
                      </p>
                      <p className="text-slate-600 dark:text-slate-300 flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800">
                        <span>Student Portal ID:</span>
                        <span className="font-mono text-emerald-600 font-bold">{selectedStudent.email || `std.${selectedStudent.rollNumber.toLowerCase()}@school.edu`}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </PrintableSlipWrapper>
            )}

            {/* DOCUMENT 2: STUDENT IDENTITY CARD (ID CARD) */}
            {profileDocType === 'idcard' && (
              <div className="space-y-4">
                <PrintableSlipWrapper
                  title="Official Student Identity Card"
                  subtitle="Campus Entry & Library Access Pass"
                  documentNo={selectedStudent.rollNumber}
                  date={new Date().toLocaleDateString('en-IN')}
                  badgeText="VALID ID"
                  badgeType="purple"
                  onClose={() => setIsProfileModalOpen(false)}
                  onPrint={() => {
                    showToast(`Printing ID Card for ${selectedStudent.firstName}`, 'success');
                    window.print();
                  }}
                  showSignatures={false}
                >
                  <div className="flex justify-center p-4">
                    <div className="w-full max-w-sm bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white p-5 rounded-2xl shadow-xl border-2 border-indigo-500/50 space-y-4 relative overflow-hidden">
                      {/* ID Card Header */}
                      <div className="text-center border-b border-indigo-800/80 pb-3 space-y-1">
                        <div className="flex items-center justify-center gap-2">
                          <img
                            src={schoolProfile.logoUrl || 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=100&auto=format&fit=crop&q=80'}
                            alt=""
                            className="w-8 h-8 rounded-lg object-contain bg-white p-0.5"
                            referrerPolicy="no-referrer"
                          />
                          <h4 className="text-xs font-black uppercase tracking-wider text-indigo-100">
                            {schoolProfile.name}
                          </h4>
                        </div>
                        <p className="text-[9px] text-indigo-300">
                          {schoolProfile.address}
                        </p>
                      </div>

                      {/* Photo & Core ID */}
                      <div className="flex items-center gap-3">
                        <img
                          src={selectedStudent.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                          alt=""
                          className="w-20 h-24 rounded-xl object-cover border-2 border-indigo-400 shadow-md shrink-0"
                        />
                        <div className="flex-1 text-xs space-y-1">
                          <p className="text-sm font-black text-white uppercase">
                            {selectedStudent.firstName} {selectedStudent.lastName}
                          </p>
                          <p className="text-[11px] font-bold text-indigo-300">
                            Class: {selectedStudent.className}-{selectedStudent.section}
                          </p>
                          <p className="text-[10px] text-slate-300 font-mono">
                            Roll No: <strong className="text-white">{selectedStudent.rollNumber}</strong>
                          </p>
                          <p className="text-[10px] text-slate-300 font-mono">
                            Adm No: <strong className="text-white">{selectedStudent.admissionNo}</strong>
                          </p>
                          <p className="text-[10px] text-rose-300 font-mono">
                            Blood: <strong className="text-white">{selectedStudent.bloodGroup}</strong>
                          </p>
                        </div>
                      </div>

                      {/* Emergency & Signature Footer */}
                      <div className="pt-2 border-t border-indigo-800/80 flex items-center justify-between text-[9px] text-indigo-200">
                        <div>
                          <p>Emergency: {selectedStudent.parentPhone}</p>
                          <p>Valid: {schoolProfile.academicSession || '2026-2027'}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-serif italic text-[11px] text-white">
                            {schoolProfile.principalName || 'Principal'}
                          </p>
                          <p className="text-[8px] uppercase text-indigo-400">Authorized Sign</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </PrintableSlipWrapper>
              </div>
            )}

            {/* DOCUMENT 3: TRANSFER CERTIFICATE (TC) */}
            {profileDocType === 'tc' && (
              <PrintableSlipWrapper
                title="School Leaving / Transfer Certificate (TC)"
                subtitle="Official Certification of Transfer"
                documentNo={`TC-${new Date().getFullYear()}-${selectedStudent.admissionNo}`}
                date={new Date().toLocaleDateString('en-IN')}
                badgeText="CERTIFIED TC"
                badgeType="warning"
                onClose={() => setIsProfileModalOpen(false)}
                onPrint={() => {
                  showToast(`Printing Transfer Certificate for ${selectedStudent.firstName}`, 'success');
                  window.print();
                }}
                signatories={{
                  leftTitle: 'Class Teacher',
                  centerTitle: 'Checking Clerk',
                  rightTitle: schoolProfile.principalName || 'Principal'
                }}
              >
                <div className="space-y-4 text-xs leading-relaxed">
                  <div className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 text-slate-800 dark:text-slate-200 space-y-2.5">
                    <p>
                      This is to certify that <strong>{selectedStudent.firstName} {selectedStudent.lastName}</strong>, Son/Daughter of <strong>{selectedStudent.parentName}</strong>, was a bonafide student of this institution in <strong>{selectedStudent.className}-{selectedStudent.section}</strong> with Admission No: <strong>{selectedStudent.admissionNo}</strong> and Roll No: <strong>{selectedStudent.rollNumber}</strong>.
                    </p>
                    <p>
                      1. Date of Birth according to Admission Register: <strong>{selectedStudent.dob}</strong>.<br />
                      2. Academic Session of study: <strong>{schoolProfile.academicSession || '2026-2027'}</strong>.<br />
                      3. Whether all school dues/fees have been paid: <strong>YES, ALL DUES CLEARED</strong>.<br />
                      4. General Conduct & Character: <strong>EXCELLENT & COMMENDABLE</strong>.<br />
                      5. Reason for leaving institution: <strong>Parent Relocation / Completion of Academic Term</strong>.
                    </p>
                    <p className="pt-2 font-semibold text-slate-900 dark:text-white">
                      We wish the student every success in all future educational endeavors and career achievements.
                    </p>
                  </div>
                </div>
              </PrintableSlipWrapper>
            )}
          </div>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {studentToDelete && (
        <Modal
          isOpen={!!studentToDelete}
          onClose={() => setStudentToDelete(null)}
          title="Delete Student Record"
          maxWidth="md"
        >
          <div className="space-y-4">
            <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 rounded-lg text-rose-800 dark:text-rose-300 text-xs font-medium">
              Warning: You are about to permanently delete the student record for{' '}
              <strong className="font-bold">{studentToDelete.firstName} {studentToDelete.lastName}</strong> (Roll: {studentToDelete.rollNumber}, Adm No: {studentToDelete.admissionNo}).
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400">
              Are you sure you want to delete this student from the school ERP database?
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStudentToDelete(null)}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteStudent}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-bold shadow-md transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Yes, Delete Student
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
