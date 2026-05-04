import { useSelector } from 'react-redux';
import { FileText, BookOpen, LayoutTemplate, StickyNote, Clock, TrendingUp, Star } from 'lucide-react';
import ActionCard from '../components/dashboard/ActionCard';
import { motion } from 'framer-motion';

const DashboardPage = () => {
  const { user } = useSelector((state) => state.auth);

  const actions = [
    { title: 'New Document', description: 'Start writing a fresh document with our advanced editor.', icon: <FileText size={24} />, to: '/editor', color: 'primary' },
    { title: 'Create Assignment', description: 'Auto-format your college assignments and lab reports.', icon: <BookOpen size={24} />, to: '/assignment', color: 'indigo' },
    { title: 'Build Resume', description: 'Create an ATS-friendly premium resume in minutes.', icon: <LayoutTemplate size={24} />, to: '/resume', color: 'purple' },
    { title: 'Smart Notes', description: 'Jot down ideas with quick bullet summarization.', icon: <StickyNote size={24} />, to: '/notes', color: 'amber' },
  ];

  // Mock recent documents
  const recentDocs = [
    { id: '1', title: 'Physics Lab Report', type: 'assignment', date: '2 hours ago', icon: <BookOpen size={16} className="text-indigo-500" /> },
    { id: '2', title: 'Software Eng Resume', type: 'resume', date: 'Yesterday', icon: <LayoutTemplate size={16} className="text-purple-500" /> },
    { id: '3', title: 'Modern Web Dev Notes', type: 'note', date: '2 days ago', icon: <StickyNote size={16} className="text-amber-500" /> },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Good afternoon, {user?.name?.split(' ')[0] || 'Student'} 👋
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          What would you like to create today?
        </p>
      </div>

      {/* Action Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
        {actions.map((action, index) => (
          <ActionCard 
            key={action.title} 
            {...action} 
            delay={0.1 * (index + 1)} 
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Recent Documents */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Clock size={20} className="text-primary-500" />
              Recent Documents
            </h2>
            <button className="text-sm text-primary-600 dark:text-primary-400 hover:underline font-medium">
              View all
            </button>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
            {recentDocs.length > 0 ? (
              <ul className="divide-y divide-gray-100 dark:divide-gray-700">
                {recentDocs.map((doc) => (
                  <motion.li 
                    key={doc.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer group"
                  >
                    <div className="px-6 py-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center shrink-0">
                        {doc.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {doc.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                          {doc.type} • {doc.date}
                        </p>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-all rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600">
                        <Star size={18} />
                      </button>
                    </div>
                  </motion.li>
                ))}
              </ul>
            ) : (
              <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                No recent documents. Time to start writing!
              </div>
            )}
          </div>
        </div>

        {/* Productivity Stats */}
        <div className="lg:col-span-1">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-primary-500" />
            Productivity
          </h2>
          
          <div className="bg-gradient-to-br from-primary-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg shadow-primary-500/20 relative overflow-hidden">
            <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              <p className="text-primary-100 text-sm font-medium mb-1">Words Written This Week</p>
              <p className="text-4xl font-bold mb-6">4,285</p>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-primary-100">Assignments</span>
                  <span className="font-semibold">2</span>
                </div>
                <div className="w-full bg-primary-800/50 rounded-full h-1.5">
                  <div className="bg-white h-1.5 rounded-full w-2/3"></div>
                </div>
                
                <div className="flex justify-between items-center text-sm pt-2">
                  <span className="text-primary-100">Notes</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="w-full bg-primary-800/50 rounded-full h-1.5">
                  <div className="bg-primary-200 h-1.5 rounded-full w-4/5"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
