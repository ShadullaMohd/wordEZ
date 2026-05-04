import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ActionCard = ({ title, description, icon, to, color, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Link 
        to={to}
        className="block bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-xl dark:shadow-none dark:hover:shadow-2xl dark:hover:shadow-black/50 border border-gray-100 dark:border-gray-700 transition-all duration-300 relative overflow-hidden group"
      >
        <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500 bg-${color}-500`}></div>
        
        <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center text-${color}-600 dark:text-${color}-400 bg-${color}-50 dark:bg-${color}-900/20 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
          {icon}
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {description}
        </p>
      </Link>
    </motion.div>
  );
};

export default ActionCard;
