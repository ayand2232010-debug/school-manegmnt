import React, { useState } from 'react';
import { Bus, Home, Plus, Phone, MapPin, Users, ShieldCheck } from 'lucide-react';
import { initialRoutes, initialHostelRooms } from '../../data/mockDatabase';
import { useAuth } from '../../context/AuthContext';

interface TransportProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const TransportManagementView: React.FC<TransportProps> = ({ showToast }) => {
  const { schoolProfile } = useAuth();
  const symbol = schoolProfile?.currencySymbol || '₹';
  const [activeTab, setActiveTab] = useState<'transport' | 'hostel'>('transport');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Bus className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            Transport & Hostel Management
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Monitor school bus routes, driver contacts, student boarding passes, and campus hostel room occupancy.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('transport')}
            className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
              activeTab === 'transport'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Bus Routes
          </button>
          <button
            onClick={() => setActiveTab('hostel')}
            className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
              activeTab === 'hostel'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Hostel Rooms
          </button>
        </div>
      </div>

      {activeTab === 'transport' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {initialRoutes.map(rt => (
            <div
              key={rt.id}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                    Vehicle: {rt.vehicleNo}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">
                    {rt.routeName}
                  </h3>
                </div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono bg-emerald-50 dark:bg-emerald-950 px-2 py-1 rounded">
                  {symbol}{rt.monthlyFee.toLocaleString()} / month
                </span>
              </div>

              <div className="space-y-2 text-xs border-t border-b border-slate-100 dark:border-slate-800 py-3 text-slate-600 dark:text-slate-400">
                <p className="flex items-center justify-between">
                  <span>Driver Name:</span>
                  <strong className="text-slate-800 dark:text-slate-200">{rt.driverName}</strong>
                </p>
                <p className="flex items-center justify-between">
                  <span>Assigned Students:</span>
                  <strong className="text-blue-600 dark:text-blue-400 font-mono">
                    {rt.assignedStudentsCount} Students
                  </strong>
                </p>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Bus Stops</span>
                <div className="flex flex-wrap gap-1.5">
                  {rt.stops.map(st => (
                    <span key={st.name} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-semibold rounded">
                      {st.name} ({st.pickupTime})
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {initialHostelRooms.map(rm => (
            <div
              key={rm.id}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100">
                  Room {rm.roomNumber} ({rm.blockName})
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {rm.roomType}
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                <p>Warden: <strong>{rm.wardenName}</strong></p>
                <p>Fee per Term: <strong className="font-mono text-amber-600">{symbol}{rm.costPerTerm.toLocaleString()}/term</strong></p>
                <p>Occupancy: <strong>{rm.occupied} / {rm.capacity} Beds</strong></p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
