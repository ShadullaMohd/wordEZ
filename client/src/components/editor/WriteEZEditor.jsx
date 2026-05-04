import { useState, useRef, useEffect, useCallback } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { Maximize2, Minimize2, Save, Download, FileText } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { updateDocument } from '../../store/slices/documentSlice';
import toast from 'react-hot-toast';

// Custom Toolbar Config
const modules = {
  toolbar: [
    [{ 'header': [1, 2, 3, 4, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'color': [] }, { 'background': [] }],
    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
    [{ 'indent': '-1'}, { 'indent': '+1' }],
    [{ 'align': [] }],
    ['blockquote', 'code-block'],
    ['link', 'image'],
    ['clean']
  ]
};

const formats = [
  'header',
  'bold', 'italic', 'underline', 'strike',
  'color', 'background',
  'list', 'bullet', 'indent',
  'align',
  'blockquote', 'code-block',
  'link', 'image'
];

const WriteEZEditor = ({ documentId, initialContent = '', initialTitle = 'Untitled Document' }) => {
  const [content, setContent] = useState(initialContent);
  const [title, setTitle] = useState(initialTitle);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [saveStatus, setSaveStatus] = useState('Saved'); // Saved, Saving..., Offline
  const quillRef = useRef(null);
  
  const dispatch = useDispatch();
  const { isOffline } = useSelector(state => state.ui);

  // Auto-save logic (debounced)
  useEffect(() => {
    if (isOffline) {
      setSaveStatus('Offline (Local Save)');
      return;
    }

    const timer = setTimeout(() => {
      setSaveStatus('Saving...');
      // MOCK SAVE API CALL
      setTimeout(() => {
        dispatch(updateDocument({ id: documentId, content, title }));
        setSaveStatus('Saved');
      }, 500);
    }, 2000);

    return () => clearTimeout(timer);
  }, [content, title, isOffline, documentId, dispatch]);

  const toggleFocusMode = () => {
    setIsFocusMode(!isFocusMode);
    // In a real app, you might want to dispatch an action to hide the sidebar completely
  };

  const handleExportPDF = () => {
    toast.success('Exporting to PDF...');
    // PDF Export Logic will go here
  };

  return (
    <div className={`flex flex-col h-full bg-white dark:bg-gray-900 transition-all duration-300 ${isFocusMode ? 'fixed inset-0 z-50 px-4 py-8 sm:px-20 lg:px-40' : 'rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm'}`}>
      
      {/* Editor Header */}
      <div className={`flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800 ${isFocusMode ? 'bg-transparent border-none px-0' : ''}`}>
        <div className="flex items-center gap-4 flex-1">
          {!isFocusMode && (
            <div className="w-10 h-10 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0">
              <FileText size={20} />
            </div>
          )}
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`font-bold bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 w-full max-w-md ${isFocusMode ? 'text-3xl lg:text-4xl' : 'text-xl'}`}
            placeholder="Document Title"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-gray-500 font-medium px-3 py-1.5 bg-gray-50 dark:bg-gray-800 rounded-full border border-gray-100 dark:border-gray-700">
            <Save size={14} className={saveStatus === 'Saving...' ? 'animate-pulse text-primary-500' : ''} />
            {saveStatus}
          </div>
          
          <button 
            onClick={handleExportPDF}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export PDF</span>
          </button>

          <button 
            onClick={toggleFocusMode}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Toggle Focus Mode"
          >
            {isFocusMode ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className={`flex-1 flex flex-col overflow-hidden ${isFocusMode ? 'mt-8' : ''}`}>
        <ReactQuill 
          ref={quillRef}
          theme="snow"
          value={content}
          onChange={setContent}
          modules={modules}
          formats={formats}
          className={`flex-1 flex flex-col h-full quill-custom ${isFocusMode ? 'quill-focus' : ''}`}
          placeholder="Start writing your masterpiece..."
        />
      </div>
      
      {/* Footer Stats */}
      <div className={`p-2 px-4 text-xs text-gray-400 dark:text-gray-500 flex justify-between items-center ${isFocusMode ? 'border-none' : 'border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/30'}`}>
        <div>
          {content.replace(/<[^>]*>?/gm, '').split(/\s+/).filter(w => w.length > 0).length} words
        </div>
        <div>
          WriteEZ Editor
        </div>
      </div>
    </div>
  );
};

export default WriteEZEditor;
