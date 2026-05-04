import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { setSidebarOpen } from '../../store/slices/uiSlice';
import { Menu, Search, Bell, Command, WifiOff } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);
  const { sidebarOpen, isOffline } = useSelector((state) => state.ui);
  const [scrolled, setScrolled] = useState(false);

  // Format path to readable title
  const getPageTitle = () => {
    const path = location.pathname.split('/')[1] || 'Dashboard';
    if (path.includes('editor')) return 'Editor';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 right-0 z-20 transition-all duration-300 ${
        sidebarOpen ? 'md:left-64 left-0' : 'left-0'
      } ${
        scrolled 
          ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm' 
          : 'bg-transparent'
      } h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8`}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(setSidebarOpen(!sidebarOpen))}
          className="p-2 -ml-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-xl font-bold text-gray-800 dark:text-white hidden sm:block">
          {getPageTitle()}
        </h1>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        {isOffline && (
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-semibold rounded-full border border-amber-200 dark:border-amber-800">
            <WifiOff size={14} />
            <span>Offline</span>
          </div>
        )}

        {/* Global Search / Command Palette Trigger */}
        <button className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <Search size={16} />
          <span>Quick search...</span>
          <div className="flex items-center gap-1 ml-4 px-1.5 py-0.5 bg-white dark:bg-gray-700 rounded text-xs font-medium border border-gray-200 dark:border-gray-600">
            <Command size={12} />
            <span>K</span>
          </div>
        </button>

        <button className="md:hidden p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <Search size={20} />
        </button>

        <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
        </button>

        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary-500 to-indigo-500 text-white flex items-center justify-center font-bold shadow-md cursor-pointer border-2 border-white dark:border-gray-800 shrink-0">
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
