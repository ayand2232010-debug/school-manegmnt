import React, { useState } from 'react';
import { Book, Plus, Search, BookOpen, UserCheck, ArrowRightLeft, X, Check } from 'lucide-react';
import { initialBooks } from '../../data/mockDatabase';
import { BookItem } from '../../types';

interface LibraryProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const LibraryManagementView: React.FC<LibraryProps> = ({ showToast }) => {
  const [books, setBooks] = useState<BookItem[]>(initialBooks);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCatalogModalOpen, setIsCatalogModalOpen] = useState(false);
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    isbn: '',
    category: 'Science',
    totalCopies: 5,
    rackNumber: 'Rack-A1'
  });

  const handleIssueBook = (bookId: string) => {
    setBooks(prev =>
      prev.map(b => {
        if (b.id === bookId && b.availableCopies > 0) {
          return { ...b, availableCopies: b.availableCopies - 1 };
        }
        return b;
      })
    );
    showToast('Book checked out to student card!', 'success');
  };

  const handleAddBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBook.title.trim() || !newBook.author.trim()) {
      showToast('Please enter Title and Author for the book', 'error');
      return;
    }

    const createdBook: BookItem = {
      id: `bk-${Date.now()}`,
      title: newBook.title.trim(),
      author: newBook.author.trim(),
      isbn: newBook.isbn.trim() || `978-0-${Math.floor(100000 + Math.random() * 900000)}`,
      category: newBook.category,
      totalCopies: Number(newBook.totalCopies) || 1,
      availableCopies: Number(newBook.totalCopies) || 1,
      rackNumber: newBook.rackNumber.trim() || 'Rack-General'
    };

    setBooks(prev => [createdBook, ...prev]);
    setIsCatalogModalOpen(false);
    setNewBook({
      title: '',
      author: '',
      isbn: '',
      category: 'Science',
      totalCopies: 5,
      rackNumber: 'Rack-A1'
    });
    showToast(`"${createdBook.title}" cataloged successfully!`, 'success');
  };

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.isbn.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Book className="w-6 h-6 text-teal-600 dark:text-teal-400" />
            Library Information & Circulation
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Catalog books, manage ISBN records, issue volumes to students and faculty, and track overdue return fines.
          </p>
        </div>

        <button
          onClick={() => setIsCatalogModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-xs font-bold shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Catalog New Book
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="relative w-full md:w-80"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by Title, Author or ISBN (Press Enter)..."
            className="w-full pl-9 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-teal-500 rounded-lg text-xs outline-none"
          />
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map(bk => (
          <div
            key={bk.id}
            className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
                  {bk.category}
                </span>
                <span className="text-[10px] font-mono text-slate-400">ISBN: {bk.isbn}</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{bk.title}</h3>
              <p className="text-xs text-slate-500 mt-1">By {bk.author}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Rack Location: {bk.rackNumber}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {bk.availableCopies} / {bk.totalCopies} Available
              </span>
              <button
                onClick={() => handleIssueBook(bk.id)}
                disabled={bk.availableCopies === 0}
                className="px-3 py-1 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white rounded text-xs font-bold cursor-pointer"
              >
                Issue Book
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CATALOG NEW BOOK MODAL */}
      {isCatalogModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-lg rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-teal-600" />
                Catalog New Book to Library
              </h3>
              <button
                onClick={() => setIsCatalogModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddBookSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Book Title *
                </label>
                <input
                  type="text"
                  required
                  value={newBook.title}
                  onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                  placeholder="e.g. Principles of Quantum Mechanics"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-teal-500"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Author Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newBook.author}
                    onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                    placeholder="e.g. Paul Dirac"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={newBook.category}
                    onChange={(e) => setNewBook({ ...newBook, category: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none"
                  >
                    <option value="Science">Science</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Literature">Literature</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="History">History</option>
                    <option value="General Reference">General Reference</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    ISBN Number
                  </label>
                  <input
                    type="text"
                    value={newBook.isbn}
                    onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })}
                    placeholder="978-0-123456"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Total Copies
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={newBook.totalCopies}
                    onChange={(e) => setNewBook({ ...newBook, totalCopies: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Rack / Shelf
                  </label>
                  <input
                    type="text"
                    value={newBook.rackNumber}
                    onChange={(e) => setNewBook({ ...newBook, rackNumber: e.target.value })}
                    placeholder="e.g. Rack-B3"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCatalogModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Catalog Book (Press Enter)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

