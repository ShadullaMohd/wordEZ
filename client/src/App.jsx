import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { setOfflineStatus } from './store/slices/uiSlice';

// Wrap lazy loaded components or just import them
// For now, importing normally to setup structure
import Layout from './components/layout/Layout';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import EditorPage from './pages/EditorPage';
import AssignmentPage from './pages/AssignmentPage';
import ResumeBuilderPage from './pages/ResumeBuilderPage';
import NotesPage from './pages/NotesPage';
import DocumentsPage from './pages/DocumentsPage';

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { theme } = useSelector((state) => state.ui);

  useEffect(() => {
    const handleOnline = () => dispatch(setOfflineStatus(false));
    const handleOffline = () => dispatch(setOfflineStatus(true));

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [dispatch]);

  return (
    <Router>
      <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200 ${theme === 'dark' ? 'dark' : ''}`}>
        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: theme === 'dark' ? '#374151' : '#fff',
            color: theme === 'dark' ? '#fff' : '#374151',
          }
        }} />
        
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/dashboard" />} />
          <Route path="/signup" element={!isAuthenticated ? <SignupPage /> : <Navigate to="/dashboard" />} />
          
          {/* Protected Routes */}
          <Route path="/" element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="editor/:id" element={<EditorPage />} />
            <Route path="editor" element={<EditorPage />} />
            <Route path="notes" element={<NotesPage />} />
            <Route path="assignment" element={<AssignmentPage />} />
            <Route path="resume" element={<ResumeBuilderPage />} />
            <Route path="documents" element={<DocumentsPage />} />
          </Route>
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
