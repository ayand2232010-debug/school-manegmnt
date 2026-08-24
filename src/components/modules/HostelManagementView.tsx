import React, { useState } from 'react';
import {
  Building2,
  Plus,
  Search,
  Users,
  Bed,
  CheckCircle2,
  AlertCircle,
  Edit,
  Trash2,
  X,
  Filter,
  UserCheck,
  Key,
  ShieldAlert,
  DollarSign
} from 'lucide-react';
import { HostelRoom } from '../../types';
import { initialHostelRooms, initialStudents } from '../../data/mockDatabase';
import { useAuth } from '../../context/AuthContext';

interface HostelProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const HostelManagementView: React.FC<HostelProps> = ({ showToast }) => {
  const { activeRole, schoolProfile } = useAuth();
  const symbol = schoolProfile?.currencySymbol || '₹';
  const [roomsList, setRoomsList] = useState<HostelRoom[]>(initialHostelRooms);
  const [selectedBlock, setSelectedBlock] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<HostelRoom | null>(null);

  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedRoomForAssign, setSelectedRoomForAssign] = useState<HostelRoom | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState(initialStudents[0]?.id || '');

  const [formData, setFormData] = useState<{
    blockName: string;
    roomNumber: string;
    roomType: 'Single' | 'Double' | 'Triple' | 'Dormitory';
    capacity: number;
    occupied: number;
    costPerTerm: number;
    wardenName: string;
  }>({
    blockName: 'Newton Block (Boys)',
    roomNumber: 'N-103',
    roomType: 'Double',
    capacity: 2,
    occupied: 0,
    costPerTerm: 1500,
    wardenName: 'Dr. Marcus Brody'
  });

  // Unique Blocks List
  const blocks = Array.from(new Set(roomsList.map(r => r.blockName)));

  // Filtered Rooms
  const filteredRooms = roomsList.filter(room => {
    const matchesBlock = selectedBlock === 'all' || room.blockName === selectedBlock;
    const matchesSearch =
      room.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.blockName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.wardenName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBlock && matchesSearch;
  });

  // Total Metrics
  const totalCapacity = roomsList.reduce((acc, r) => acc + r.capacity, 0);
  const totalOccupied = roomsList.reduce((acc, r) => acc + r.occupied, 0);
  const occupancyPercentage = totalCapacity > 0 ? Math.round((totalOccupied / totalCapacity) * 100) : 0;

  // Open Add Modal
  const handleOpenAddModal = () => {
    setEditingRoom(null);
    setFormData({
      blockName: 'Newton Block (Boys)',
      roomNumber: `N-${100 + roomsList.length + 1}`,
      roomType: 'Double',
      capacity: 2,
      occupied: 0,
      costPerTerm: 1500,
      wardenName: 'Dr. Marcus Brody'
    });
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEditModal = (room: HostelRoom) => {
    setEditingRoom(room);
    setFormData({
      blockName: room.blockName,
      roomNumber: room.roomNumber,
      roomType: room.roomType,
      capacity: room.capacity,
      occupied: room.occupied,
      costPerTerm: room.costPerTerm,
      wardenName: room.wardenName
    });
    setIsModalOpen(true);
  };

  // Save Room
  const handleSaveRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.roomNumber || !formData.blockName) {
      showToast('Please fill in required room and block details', 'error');
      return;
    }

    if (editingRoom) {
      setRoomsList(prev =>
        prev.map(item => (item.id === editingRoom.id ? { ...item, ...formData } : item))
      );
      showToast(`Hostel Room ${formData.roomNumber} updated successfully!`, 'success');
    } else {
      const newRoom: HostelRoom = {
        id: `hst-${Date.now()}`,
        ...formData
      };
      setRoomsList(prev => [...prev, newRoom]);
      showToast(`New Room ${formData.roomNumber} added to ${formData.blockName}!`, 'success');
    }

    setIsModalOpen(false);
  };

  // Delete Room
  const handleDeleteRoom = (id: string) => {
    if (window.confirm('Are you sure you want to remove this room from hostel records?')) {
      setRoomsList(prev => prev.filter(r => r.id !== id));
      showToast('Hostel room record deleted', 'info');
    }
  };

  // Open Student Allocation Modal
  const handleOpenAssignModal = (room: HostelRoom) => {
    if (room.occupied >= room.capacity) {
      showToast('This room is already at full capacity!', 'error');
      return;
    }
    setSelectedRoomForAssign(room);
    setIsAssignModalOpen(true);
  };

  // Confirm Allocation
  const handleConfirmAllocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoomForAssign) return;

    const student = initialStudents.find(s => s.id === selectedStudentId);

    setRoomsList(prev =>
      prev.map(r =>
        r.id === selectedRoomForAssign.id
          ? { ...r, occupied: Math.min(r.capacity, r.occupied + 1) }
          : r
      )
    );

    showToast(
      `Student ${student ? `${student.firstName} ${student.lastName}` : ''} allocated to Room ${selectedRoomForAssign.roomNumber}!`,
      'success'
    );

    setIsAssignModalOpen(false);
  };

  const isTeacherOrAdmin = ['Super Admin', 'School Admin', 'Principal'].includes(activeRole);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            Hostel & Residential Accommodation
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage hostel blocks, room allotments, bed capacities, wardens, and residency fees.
          </p>
        </div>

        {isTeacherOrAdmin && (
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-md transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Add Hostel Room
          </button>
        )}
      </div>

      {/* Metric Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Hostel Blocks</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">{blocks.length}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
            <Bed className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Total Rooms</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">{roomsList.length}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Total Occupants</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">
              {totalOccupied} / {totalCapacity}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Occupancy Rate</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">{occupancyPercentage}%</p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-[240px]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by room number, block, or warden..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-500 uppercase">Block:</span>
          <select
            value={selectedBlock}
            onChange={e => setSelectedBlock(e.target.value)}
            className="bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Hostel Blocks</option>
            {blocks.map(b => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Hostel Rooms Grid */}
      {filteredRooms.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-dashed border-slate-300 dark:border-slate-800 text-center space-y-3">
          <Building2 className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">
            No Hostel Rooms Found
          </h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try resetting your block filter or search query.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRooms.map(room => {
            const isFull = room.occupied >= room.capacity;
            const availableBeds = room.capacity - room.occupied;

            return (
              <div
                key={room.id}
                className="bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between hover:border-indigo-500/80 transition-all space-y-4 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 uppercase">
                      Room {room.roomNumber}
                    </span>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                        isFull
                          ? 'bg-rose-50 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 border-rose-200'
                          : 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border-emerald-200'
                      }`}
                    >
                      {isFull ? 'Fully Occupied' : `${availableBeds} Bed Available`}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span>{room.blockName}</span>
                  </h3>

                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Room Type:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{room.roomType} Room</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Occupancy:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {room.occupied} / {room.capacity} Beds
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Term Fee:</span>
                      <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
                        {symbol}{room.costPerTerm.toLocaleString()} / term
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Warden Assigned:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{room.wardenName}</span>
                    </div>
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1">
                    {isTeacherOrAdmin && (
                      <>
                        <button
                          onClick={() => handleOpenEditModal(room)}
                          className="p-1.5 text-slate-400 hover:text-indigo-600 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title="Edit Room Details"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteRoom(room.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title="Delete Room"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>

                  <button
                    onClick={() => handleOpenAssignModal(room)}
                    disabled={isFull}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                      isFull
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs active:scale-95'
                    }`}
                  >
                    <Bed className="w-3.5 h-3.5" />
                    {isFull ? 'Full' : 'Allocate Bed'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CREATE / EDIT HOSTEL ROOM MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-indigo-600" />
                {editingRoom ? 'Edit Hostel Room' : 'Add New Hostel Room'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveRoom} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Block Name</label>
                <input
                  type="text"
                  value={formData.blockName}
                  onChange={e => setFormData({ ...formData, blockName: e.target.value })}
                  placeholder="e.g. Newton Block (Boys)"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Room No.</label>
                  <input
                    type="text"
                    value={formData.roomNumber}
                    onChange={e => setFormData({ ...formData, roomNumber: e.target.value })}
                    placeholder="e.g. N-101"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Room Type</label>
                  <select
                    value={formData.roomType}
                    onChange={e => setFormData({ ...formData, roomType: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                  >
                    <option value="Single">Single</option>
                    <option value="Double">Double</option>
                    <option value="Triple">Triple</option>
                    <option value="Dormitory">Dormitory</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Total Bed Capacity</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={formData.capacity}
                    onChange={e => setFormData({ ...formData, capacity: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Cost Per Term ($)</label>
                  <input
                    type="number"
                    value={formData.costPerTerm}
                    onChange={e => setFormData({ ...formData, costPerTerm: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Warden Name</label>
                <input
                  type="text"
                  value={formData.wardenName}
                  onChange={e => setFormData({ ...formData, wardenName: e.target.value })}
                  placeholder="e.g. Dr. Marcus Brody"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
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
                  Save Room
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ALLOCATE BED TO STUDENT MODAL */}
      {isAssignModalOpen && selectedRoomForAssign && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Bed className="w-5 h-5 text-indigo-600" />
                Allocate Bed to Student
              </h3>
              <button
                type="button"
                onClick={() => setIsAssignModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 bg-indigo-50 dark:bg-indigo-950/60 rounded-lg border border-indigo-100 dark:border-indigo-900 text-xs text-indigo-900 dark:text-indigo-200 space-y-1">
              <p className="font-bold">Room {selectedRoomForAssign.roomNumber} ({selectedRoomForAssign.blockName})</p>
              <p className="text-[11px] opacity-80">
                Available: {selectedRoomForAssign.capacity - selectedRoomForAssign.occupied} bed(s) • ${selectedRoomForAssign.costPerTerm}/term
              </p>
            </div>

            <form onSubmit={handleConfirmAllocation} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Select Student</label>
                <select
                  value={selectedStudentId}
                  onChange={e => setSelectedStudentId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                >
                  {initialStudents.map(std => (
                    <option key={std.id} value={std.id}>
                      {std.firstName} {std.lastName} ({std.admissionNo} - {std.className})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAssignModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-md"
                >
                  Confirm Allocation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
