import React, { useState } from 'react';
import { Bell, Send, Mail, MessageSquare, Plus, CheckCircle2 } from 'lucide-react';
import { initialNotices } from '../../data/mockDatabase';
import { Notice } from '../../types';

interface CommProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const CommunicationView: React.FC<CommProps> = ({ showToast }) => {
  const [notices, setNotices] = useState<Notice[]>(initialNotices);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [targetRole, setTargetRole] = useState<'All' | 'Teachers' | 'Students' | 'Parents'>('All');
  const [category, setCategory] = useState<'Academic' | 'Exam' | 'Sports' | 'Fee' | 'General'>('General');

  const handlePostNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const newN: Notice = {
      id: `ntc-${Date.now()}`,
      title,
      content,
      category,
      targetRole,
      authorName: 'Principal Dr. R. Sharma',
      date: new Date().toISOString().split('T')[0],
      isPinned: true
    };

    setNotices(prev => [newN, ...prev]);
    setTitle('');
    setContent('');
    showToast('Notice published and broadcasted via SMS/Email!', 'success');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Bell className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            Communication & Announcement Hub
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Publish institutional notices, broadcast urgent SMS alerts, and email monthly newsletters to parents and teachers.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Post Form */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-blue-600" />
            Create Announcement / Notice
          </h3>

          <form onSubmit={handlePostNotice} className="space-y-3">
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Notice Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Science Fair Registration Deadline"
                className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Target Audience</label>
                <select
                  value={targetRole}
                  onChange={e => setTargetRole(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                >
                  <option value="All">All Users</option>
                  <option value="Teachers">Teachers Only</option>
                  <option value="Students">Students Only</option>
                  <option value="Parents">Parents Only</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Category</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
                >
                  <option value="General">General</option>
                  <option value="Academic">Academic</option>
                  <option value="Exam">Exam</option>
                  <option value="Sports">Sports</option>
                  <option value="Fee">Fee Alert</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Message Content</label>
              <textarea
                rows={4}
                required
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="Write full text notice details..."
                className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg shadow flex items-center justify-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              Publish & Broadcast Notice
            </button>
          </form>
        </div>

        {/* Notices Stream */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Active Notice Feed</h3>

          <div className="space-y-3">
            {notices.map(nt => (
              <div
                key={nt.id}
                className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                    {nt.category} • Target: {nt.targetRole}
                  </span>
                  <span className="text-[10px] text-slate-400">{nt.date}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{nt.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">{nt.content}</p>
                <div className="text-[10px] text-slate-400 font-medium">By {nt.authorName}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
