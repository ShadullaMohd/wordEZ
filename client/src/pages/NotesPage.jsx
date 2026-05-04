import { useState } from 'react';
import { Plus, Search, Tag, Edit3, Trash2, Eye, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_NOTES = [
  { id: '1', title: 'React Performance Tips', content: 'Use useMemo for expensive calculations. \nAlways memoize callbacks with useCallback. \n<mark>Avoid anonymous functions in render</mark> to prevent unnecessary re-renders.', tags: ['React', 'Web Dev'], date: '2023-10-15', isHighYield: true },
  { id: '2', title: 'Calculus 101 Formulas', content: 'Derivative of x^n is nx^(n-1). \nChain rule: f(g(x))\' = f\'(g(x)) * g\'(x). \n<mark>Integration by parts: udv = uv - vdu</mark>', tags: ['Math'], date: '2023-10-14', isHighYield: false },
  { id: '3', title: 'Psychology Midterm', content: 'Classical conditioning (Pavlov). \nOperant conditioning (Skinner) - <mark>reinforcement vs punishment</mark>. \nCognitive dissonance theory.', tags: ['Psych', 'Midterm'], date: '2023-10-10', isHighYield: true },
];

const NotesPage = () => {
  const [notes, setNotes] = useState(MOCK_NOTES);
  const [search, setSearch] = useState('');
  const [revisionMode, setRevisionMode] = useState(false);

  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(search.toLowerCase()) || 
    note.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  const renderContent = (content) => {
    if (!revisionMode) return <div dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br/>') }} />;
    // In revision mode, ONLY show highlights
    const highlights = [...content.matchAll(/<mark>(.*?)<\/mark>/g)].map(m => m[1]);
    if (highlights.length === 0) return <span className="text-gray-400 italic">No highlights in this note.</span>;
    return (
      <ul className="list-disc pl-5 space-y-1">
        {highlights.map((h, i) => <li key={i} className="text-amber-600 dark:text-amber-400 font-medium">{h}</li>)}
      </ul>
    );
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Smart Notes
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Jot down ideas, tag them, and study smarter with Revision Mode.
          </p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search notes or tags..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-10 w-full md:w-64"
            />
          </div>
          <button className="btn-primary flex items-center justify-center gap-2 px-3">
            <Plus size={20} /> <span className="hidden sm:inline">New Note</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Sidebar - Filters & Modes */}
        <div className="lg:col-span-1 space-y-4 shadow-sm bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 h-fit">
          <div 
            className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${revisionMode ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20' : 'border-transparent bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            onClick={() => setRevisionMode(!revisionMode)}
          >
            <div className="flex items-center gap-2 mb-2 font-bold text-gray-900 dark:text-white">
              <Sparkles className={revisionMode ? 'text-amber-500' : 'text-gray-400'} size={20} />
              Revision Mode
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Filters out all noise and only shows the highlighted essential text from your notes.
            </p>
            
            {/* Toggle Switch */}
            <div className={`mt-3 w-12 h-6 rounded-full p-1 transition-colors ${revisionMode ? 'bg-amber-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${revisionMode ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </div>
          </div>
          
          <hr className="border-gray-100 dark:border-gray-700 my-2" />
          
          <div className="px-2">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Popular Tags</h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'Math', 'Psych', 'Exam', 'Draft'].map(tag => (
                <button key={tag} onClick={() => setSearch(tag)} className="px-2.5 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Notes Grid */}
        <div className="lg:col-span-3">
          {filteredNotes.length === 0 ? (
            <div className="text-center p-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
              <Tag size={48} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No notes found</h3>
              <p className="text-gray-500">Try adjusting your search or create a new note.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence>
                {filteredNotes.map((note) => (
                  <motion.div 
                    key={note.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`bg-white dark:bg-gray-800 p-5 rounded-xl border shadow-sm group hover:shadow-md transition-all ${
                      revisionMode ? 'border-amber-200 dark:border-amber-800' : 'border-gray-100 dark:border-gray-700'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg">{note.title}</h3>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-gray-400 hover:text-blue-500 rounded"><Edit3 size={16} /></button>
                        <button className="p-1.5 text-gray-400 hover:text-red-500 rounded"><Trash2 size={16} /></button>
                      </div>
                    </div>
                    
                    <div className={`text-sm mb-4 line-clamp-4 ${revisionMode ? 'bg-amber-50 dark:bg-gray-900 p-3 rounded-lg border border-amber-100 dark:border-gray-700/50' : 'text-gray-600 dark:text-gray-300'}`}>
                      {renderContent(note.content)}
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                      <div className="flex flex-wrap gap-1.5">
                        {note.tags.map(tag => (
                          <span key={tag} className="text-[10px] font-semibold px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs text-gray-400">{note.date}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotesPage;
