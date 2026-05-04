import { useState } from 'react';
import { BookOpen, FileText, Beaker, CheckCircle2, ChevronRight, Download, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';

const AssignmentPage = () => {
  const { user } = useSelector(state => state.auth);
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState('college');
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    studentName: user?.name || '',
    rollNo: '',
    professor: '',
    date: new Date().toISOString().split('T')[0],
    content: ''
  });

  const templates = [
    { id: 'college', name: 'Standard College Assignment', icon: <BookOpen className="text-primary-500" /> },
    { id: 'lab', name: 'Scientific Lab Report', icon: <Beaker className="text-secondary-500" /> },
    { id: 'project', name: 'Final Project Report', icon: <FileText className="text-indigo-500" /> }
  ];

  const handleGenerate = () => {
    toast.success('Assignment Generated!');
    setStep(3); // Move to preview/export step
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Assignment Generator
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Create perfectly formatted academic documents in seconds.
        </p>
      </div>

      {/* Progress Stepper */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 dark:bg-gray-700 -z-10 rounded-full"></div>
        <div className={`absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary-500 -z-10 rounded-full transition-all duration-500`} style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}></div>
        
        {[1, 2, 3].map((num) => (
          <div key={num} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${step >= num ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400'}`}>
            {step > num ? <CheckCircle2 size={20} /> : num}
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 min-h-[500px] overflow-hidden">
        
        {/* STEP 1: Choose Template */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8">
            <h2 className="text-xl font-semibold mb-6">Select a Template</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {templates.map(tpl => (
                <div 
                  key={tpl.id}
                  onClick={() => setSelectedTemplate(tpl.id)}
                  className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedTemplate === tpl.id 
                      ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-900/10' 
                      : 'border-gray-100 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="w-12 h-12 rounded-lg bg-white dark:bg-gray-900 shadow-sm flex items-center justify-center mb-4">
                    {tpl.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">{tpl.name}</h3>
                  <p className="text-xs text-gray-500 mt-2">Auto-formats title page, headers, and margins.</p>
                </div>
              ))}
            </div>
            
            <div className="mt-10 flex justify-end">
              <button onClick={() => setStep(2)} className="btn-primary flex items-center gap-2">
                Next Step <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: Fill Details */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col lg:flex-row h-full">
            <div className="w-full lg:w-1/2 p-8 border-r border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-semibold mb-6">Assignment Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Assignment Title</label>
                  <input type="text" className="input-field" value={formData.title} onChange={e=>setFormData({...formData, title: e.target.value})} placeholder="e.g. Impact of AI on Modern Software" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Subject / Course</label>
                    <input type="text" className="input-field" value={formData.subject} onChange={e=>setFormData({...formData, subject: e.target.value})} placeholder="CS101" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Date</label>
                    <input type="date" className="input-field" value={formData.date} onChange={e=>setFormData({...formData, date: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Student Name</label>
                  <input type="text" className="input-field" value={formData.studentName} onChange={e=>setFormData({...formData, studentName: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Roll / ID Number</label>
                    <input type="text" className="input-field" value={formData.rollNo} onChange={e=>setFormData({...formData, rollNo: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Professor</label>
                    <input type="text" className="input-field" value={formData.professor} onChange={e=>setFormData({...formData, professor: e.target.value})} />
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex justify-between">
                <button onClick={() => setStep(1)} className="btn-secondary">Back</button>
                <button onClick={handleGenerate} className="btn-primary flex items-center gap-2">
                  Generate Document
                </button>
              </div>
            </div>
            
            {/* Quick Content Input */}
            <div className="w-full lg:w-1/2 p-8 bg-gray-50 dark:bg-gray-900/50">
               <h2 className="text-xl font-semibold mb-6">Quick Content Insert</h2>
               <p className="text-sm text-gray-500 mb-4">Paste your raw text here, and we'll format it perfectly according to the template.</p>
               <textarea 
                  className="w-full h-[300px] p-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                  placeholder="Paste main body text here..."
                  value={formData.content}
                  onChange={e=>setFormData({...formData, content: e.target.value})}
               ></textarea>
            </div>
          </motion.div>
        )}

        {/* STEP 3: Preview & Export */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 flex flex-col items-center justify-center min-h-[500px]">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Assignment Ready!</h2>
            <p className="text-gray-500 mb-8 max-w-md text-center">
              Your document has been successfully formatted according to the {templates.find(t=>t.id === selectedTemplate)?.name}.
            </p>
            
            <div className="flex gap-4">
              <button 
                onClick={() => toast.success('Opening in Editor...')} 
                className="btn-secondary flex items-center gap-2"
              >
                <Eye size={18} /> Open in Editor
              </button>
              <button 
                onClick={() => toast.success('Exporting PDF...')} 
                className="btn-primary flex items-center gap-2"
              >
                <Download size={18} /> Export as PDF
              </button>
            </div>
            
            <button onClick={() => setStep(1)} className="mt-8 text-sm text-primary-600 font-medium hover:underline">
              Create another assignment
            </button>
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default AssignmentPage;
