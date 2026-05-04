import { useState } from 'react';
import ResumePreview from '../components/resume/ResumePreview';
import { Download, LayoutTemplate, Crown, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const initialData = {
  personal: {
    name: '', title: '', email: '', phone: '', location: '', website: '', summary: ''
  },
  experience: [
    { company: '', position: '', startDate: '', endDate: '', description: '' }
  ],
  education: [
    { school: '', degree: '', year: '' }
  ],
  projects: [],
  skills: []
};

const ResumeBuilderPage = () => {
  const [data, setData] = useState(initialData);
  const [template, setTemplate] = useState('modern');
  const [skillsInput, setSkillsInput] = useState('');

  const handlePersonalChange = (e) => {
    setData({ ...data, personal: { ...data.personal, [e.target.name]: e.target.value } });
  };

  const handleArrayChange = (field, index, key, value) => {
    const newArray = [...data[field]];
    newArray[index][key] = value;
    setData({ ...data, [field]: newArray });
  };

  const addArrayItem = (field, template) => {
    setData({ ...data, [field]: [...data[field], template] });
  };

  const removeArrayItem = (field, index) => {
    const newArray = [...data[field]];
    newArray.splice(index, 1);
    setData({ ...data, [field]: newArray });
  };

  const handleSkillsAdd = (e) => {
    if (e.key === 'Enter' && skillsInput.trim() !== '') {
      e.preventDefault();
      setData({ ...data, skills: [...data.skills, skillsInput.trim()] });
      setSkillsInput('');
    }
  };

  const removeSkill = (index) => {
    const newSkills = [...data.skills];
    newSkills.splice(index, 1);
    setData({ ...data, skills: newSkills });
  };

  const handleExportPDF = () => {
    toast.success('Generating PDF...');
    // Real PDF generation using pdf-lib or html2canvas+jsPDF would happen here
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      
      {/* LEFT: Form Editor */}
      <div className="w-1/2 h-full overflow-y-auto border-r border-gray-200 dark:border-gray-800 p-6 xl:p-8 custom-scrollbar bg-gray-50 dark:bg-gray-900/50">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Resume Builder</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Fill your details, see live preview.</p>
          </div>
          <div className="flex bg-white dark:bg-gray-800 p-1 rounded-lg border border-gray-200 dark:border-gray-700">
            <button 
              onClick={() => setTemplate('modern')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${template === 'modern' ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
            >
              Modern
            </button>
            <button 
              onClick={() => setTemplate('classic')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${template === 'classic' ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
            >
              Classic <Crown size={12} className="inline ml-1 text-amber-500" />
            </button>
          </div>
        </div>

        <div className="space-y-8">
          {/* Personal Info */}
          <section className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <h2 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">Personal Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Full Name</label>
                <input type="text" name="name" value={data.personal.name} onChange={handlePersonalChange} className="input-field py-1.5 text-sm" />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Professional Title</label>
                <input type="text" name="title" value={data.personal.title} onChange={handlePersonalChange} className="input-field py-1.5 text-sm" placeholder="e.g. Software Engineer" />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Email</label>
                <input type="email" name="email" value={data.personal.email} onChange={handlePersonalChange} className="input-field py-1.5 text-sm" />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Phone</label>
                <input type="tel" name="phone" value={data.personal.phone} onChange={handlePersonalChange} className="input-field py-1.5 text-sm" />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Location</label>
                <input type="text" name="location" value={data.personal.location} onChange={handlePersonalChange} className="input-field py-1.5 text-sm" placeholder="City, Country" />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Website / Link</label>
                <input type="url" name="website" value={data.personal.website} onChange={handlePersonalChange} className="input-field py-1.5 text-sm" placeholder="github.com/username" />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Professional Summary</label>
                <textarea name="summary" value={data.personal.summary} onChange={handlePersonalChange} rows={3} className="input-field py-1.5 text-sm resize-none"></textarea>
              </div>
            </div>
          </section>

          {/* Education */}
          <section className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-800 dark:text-white">Education</h2>
            </div>
            
            <div className="space-y-4">
              {data.education.map((edu, i) => (
                <div key={i} className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 relative">
                  <button onClick={() => removeArrayItem('education', i)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 p-1">
                    <Trash2 size={16} />
                  </button>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">School / University</label>
                      <input type="text" value={edu.school} onChange={(e) => handleArrayChange('education', i, 'school', e.target.value)} className="input-field py-1.5 text-sm" />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Degree</label>
                      <input type="text" value={edu.degree} onChange={(e) => handleArrayChange('education', i, 'degree', e.target.value)} className="input-field py-1.5 text-sm bg-white dark:bg-gray-800" />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Graduation Year</label>
                      <input type="text" value={edu.year} onChange={(e) => handleArrayChange('education', i, 'year', e.target.value)} className="input-field py-1.5 text-sm bg-white dark:bg-gray-800" />
                    </div>
                  </div>
                </div>
              ))}
              <button 
                onClick={() => addArrayItem('education', { school: '', degree: '', year: '' })}
                className="w-full py-2 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-500 hover:border-primary-500 hover:text-primary-600 transition-colors flex items-center justify-center gap-2"
              >
                <Plus size={16} /> Add Education
              </button>
            </div>
          </section>

          {/* Skills */}
          <section className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <h2 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">Skills</h2>
            <div className="mb-3">
              <input 
                type="text" 
                value={skillsInput} 
                onChange={(e) => setSkillsInput(e.target.value)}
                onKeyDown={handleSkillsAdd}
                className="input-field py-1.5 text-sm" 
                placeholder="Type a skill and press Enter..." 
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, i) => (
                <div key={i} className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium flex items-center gap-1.5 border border-primary-100 dark:border-primary-800">
                  {skill}
                  <button onClick={() => removeSkill(i)} className="hover:text-red-500"><X size={12} /></button>
                </div>
              ))}
              {data.skills.length === 0 && <span className="text-sm text-gray-400">No skills added yet.</span>}
            </div>
          </section>

        </div>
      </div>

      {/* RIGHT: Live Preview */}
      <div className="w-1/2 h-full bg-gray-500/10 dark:bg-black/40 flex flex-col items-center justify-start overflow-y-auto p-8 relative hidden md:block">
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <button onClick={handleExportPDF} className="btn-primary py-1.5 px-3 flex items-center gap-2 text-sm">
            <Download size={16} /> Export PDF
          </button>
        </div>
        
        {/* A4 Paper Container */}
        <div className="w-full max-w-[794px] bg-white shadow-2xl origin-top transition-all duration-300" style={{ minHeight: '1123px' }}>
          <ResumePreview data={data} template={template} />
        </div>
      </div>
    </div>
  );
};

// Simple X icon for skills tag
const X = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default ResumeBuilderPage;
