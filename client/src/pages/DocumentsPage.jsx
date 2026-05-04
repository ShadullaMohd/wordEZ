import { useState } from 'react';
import { Search, Filter, MoreVertical, FileText, Download, Trash2, Edit } from 'lucide-react';
import { motion } from 'framer-motion';

const MOCK_DOCS = [
  { id: '1', title: 'Philosophy Essay: Meaning of Life', type: 'assignment', date: '2023-10-18', size: '12 KB', status: 'saved' },
  { id: '2', title: 'Software Engineer Resume 2024', type: 'resume', date: '2023-10-17', size: '45 KB', status: 'saved' },
  { id: '3', title: 'Biology Notes Ch 1-5', type: 'note', date: '2023-10-15', size: '8 KB', status: 'offline' },
  { id: '4', title: 'Calculus Assignment 4', type: 'assignment', date: '2023-10-10', size: '15 KB', status: 'saved' },
  { id: '5', title: 'Draft Cover Letter', type: 'document', date: '2023-10-05', size: '5 KB', status: 'saved' },
];

const DocumentsPage = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // all, assignment, resume, note, document

  const filteredDocs = MOCK_DOCS.filter(doc => 
    (filter === 'all' || doc.type === filter) &&
    doc.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          My Documents
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage, export, and organize all your work in one place.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-t-xl border border-gray-200 dark:border-gray-700 shadow-sm gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search documents..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 hide-scrollbar">
          {['all', 'assignment', 'resume', 'note', 'document'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full capitalize whitespace-nowrap transition-colors ${
                filter === f 
                  ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900' 
                  : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 border border-t-0 border-gray-200 dark:border-gray-700 rounded-b-xl shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700 text-xs uppercase text-gray-500 dark:text-gray-400 font-semibold tracking-wider">
              <th className="p-4 w-1/2">Name</th>
              <th className="p-4">Type</th>
              <th className="p-4">Date</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
            {filteredDocs.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-8 text-center text-gray-500">
                  No documents found matching your criteria.
                </td>
              </tr>
            ) : (
              filteredDocs.map((doc) => (
                <motion.tr 
                  key={doc.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors group"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-primary-50 dark:bg-primary-900/20 text-primary-500 flex items-center justify-center">
                        <FileText size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{doc.title}</p>
                        <p className="text-xs text-gray-400">{doc.size} {doc.status === 'offline' && '• Offline'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded text-xs font-medium capitalize">
                      {doc.type}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-500 dark:text-gray-400">
                    {doc.date}
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-gray-400 hover:text-blue-500 rounded tooltip" title="Edit"><Edit size={16}/></button>
                      <button className="p-1.5 text-gray-400 hover:text-indigo-500 rounded tooltip" title="Export PDF"><Download size={16}/></button>
                      <button className="p-1.5 text-gray-400 hover:text-red-500 rounded tooltip" title="Delete"><Trash2 size={16}/></button>
                    </div>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DocumentsPage;
