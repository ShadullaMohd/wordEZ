import { NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme, setSidebarOpen } from '../../store/slices/uiSlice';
import { logout } from '../../store/slices/authSlice';
import { 
  FileText, LayoutDashboard, PenTool, LayoutTemplate, 
  StickyNote, Crown, Moon, Sun, LogOut, X, BookOpen 
} from 'lucide-react';

const Sidebar = () => {
  const dispatch = useDispatch();
  const { theme, sidebarOpen } = useSelector((state) => state.ui);
  const { user } = useSelector((state) => state.auth);

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'My Documents', path: '/documents', icon: <FileText size={20} /> },
    { name: 'New Document', path: '/editor', icon: <PenTool size={20} /> },
    { name: 'Assignments', path: '/assignment', icon: <BookOpen size={20} /> },
    { name: 'Resume Builder', path: '/resume', icon: <LayoutTemplate size={20} /> },
    { name: 'Smart Notes', path: '/notes', icon: <StickyNote size={20} /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 z-20 md:hidden" 
          onClick={() => dispatch(setSidebarOpen(false))}
        />
      )}
      
      {/* Sidebar Container */}
      <aside 
        className={`fixed top-0 left-0 z-30 h-screen w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-500/30">
              W
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-400">
              WriteEZ
            </span>
          </div>
          <button 
            className="md:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            onClick={() => dispatch(setSidebarOpen(false))}
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 overflow-y-auto h-[calc(100vh-4rem-140px)]">
          <div className="space-y-1">
            <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-4">Menu</p>
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
                    isActive
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`
                }
                onClick={() => {
                  if (window.innerWidth < 768) {
                    dispatch(setSidebarOpen(false));
                  }
                }}
              >
                <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
                {item.name}
              </NavLink>
            ))}
          </div>

          {!user?.isPremium && (
            <div className="mt-8 p-4 bg-gradient-to-br from-indigo-50 to-primary-50 dark:from-indigo-900/20 dark:to-primary-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800/30 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-2 opacity-10 transform translate-x-2 -translate-y-2 group-hover:scale-110 transition-transform">
                <Crown size={64} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold mb-1">
                  <Crown size={16} className="fill-current" />
                  Upgrade to PRO
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 mb-3">
                  Unlock resume builder & advanced features.
                </p>
                <button className="w-full py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors shadow-md shadow-indigo-500/20">
                  Upgrade Now
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="flex justify-between items-center px-1 mb-4 hidden">
             {/* Future use */}
          </div>
          <div className="space-y-1">
            <button 
              onClick={() => dispatch(toggleTheme())}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <button 
              onClick={() => dispatch(logout())}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <LogOut size={20} />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
