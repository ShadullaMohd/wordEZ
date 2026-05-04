import { Mail, Phone, MapPin, Link as LinkIcon, Briefcase, GraduationCap } from 'lucide-react';

const ResumePreview = ({ data, template }) => {
  if (template === 'modern') {
    return (
      <div className="bg-white p-8 min-h-[800px] shadow-sm font-sans text-gray-800" id="resume-preview">
        {/* Header */}
        <header className="border-b-2 border-gray-900 pb-6 mb-6">
          <h1 className="text-3xl font-bold uppercase tracking-widest text-gray-900 mb-2">{data.personal.name || 'YOUR NAME'}</h1>
          <h2 className="text-xl text-primary-600 font-medium mb-4">{data.personal.title || 'Professional Title'}</h2>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            {data.personal.email && (
              <div className="flex items-center gap-1.5"><Mail size={14} /> {data.personal.email}</div>
            )}
            {data.personal.phone && (
              <div className="flex items-center gap-1.5"><Phone size={14} /> {data.personal.phone}</div>
            )}
            {data.personal.location && (
              <div className="flex items-center gap-1.5"><MapPin size={14} /> {data.personal.location}</div>
            )}
            {data.personal.website && (
              <div className="flex items-center gap-1.5"><LinkIcon size={14} /> {data.personal.website}</div>
            )}
          </div>
        </header>

        {/* Summary */}
        {data.personal.summary && (
          <section className="mb-6">
            <p className="text-sm leading-relaxed text-gray-700">{data.personal.summary}</p>
          </section>
        )}

        <div className="grid grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="col-span-2 space-y-6">
            {/* Experience */}
            {data.experience.length > 0 && (
              <section>
                <div className="flex items-center gap-2 mb-4 text-gray-900">
                  <Briefcase size={18} />
                  <h3 className="text-lg font-bold uppercase tracking-wider">Experience</h3>
                </div>
                <div className="space-y-4">
                  {data.experience.map((exp, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-baseline mb-1">
                        <h4 className="font-bold text-gray-800">{exp.position}</h4>
                        <span className="text-xs font-semibold text-primary-600">{exp.startDate} - {exp.endDate || 'Present'}</span>
                      </div>
                      <div className="text-sm font-medium text-gray-600 mb-2">{exp.company}</div>
                      <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {data.projects.length > 0 && (
              <section>
                <div className="flex items-center gap-2 mb-4 text-gray-900">
                  <Briefcase size={18} />
                  <h3 className="text-lg font-bold uppercase tracking-wider">Projects</h3>
                </div>
                <div className="space-y-4">
                  {data.projects.map((proj, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-baseline mb-1">
                        <h4 className="font-bold text-gray-800">{proj.name}</h4>
                        <span className="text-xs text-primary-600 font-medium">{proj.link}</span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Side Column */}
          <div className="col-span-1 space-y-6">
            {/* Education */}
            {data.education.length > 0 && (
              <section>
                <div className="flex items-center gap-2 mb-4 text-gray-900">
                  <GraduationCap size={18} />
                  <h3 className="text-lg font-bold uppercase tracking-wider">Education</h3>
                </div>
                <div className="space-y-4">
                  {data.education.map((edu, i) => (
                    <div key={i}>
                      <h4 className="font-bold text-gray-800 leading-tight">{edu.degree}</h4>
                      <div className="text-sm text-gray-600 mt-1">{edu.school}</div>
                      <div className="text-xs text-gray-500 mt-1">{edu.year}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Skills */}
            {data.skills.length > 0 && (
              <section>
                <h3 className="text-lg font-bold uppercase tracking-wider text-gray-900 mb-4 border-b border-gray-200 pb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {data.skills.map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Classic Template Fallback
  return (
    <div className="bg-white p-8 min-h-[800px] shadow-sm font-serif text-gray-900" id="resume-preview">
      <div className="text-center border-b-2 border-gray-300 pb-4 mb-6">
        <h1 className="text-4xl font-bold mb-2">{data.personal.name || 'Your Name'}</h1>
        <p className="text-sm text-gray-600">
          {data.personal.email} • {data.personal.phone} • {data.personal.location}
        </p>
      </div>
      {/* ... similar mapping for classic layout ... */}
      <div className="text-center text-gray-400 italic text-sm mt-10">Select Modern template for detailed view</div>
    </div>
  );
};

export default ResumePreview;
