import React, { useState, useEffect } from 'react';
import { 
  User, Briefcase, GraduationCap, FolderGit, 
  Settings, Plus, Trash2, ChevronDown, ChevronUp, Check, AlertCircle, Sparkles 
} from 'lucide-react';

const ResumeForm = ({ resumeData, onChange, onSave, saveStatus }) => {
  const [activeSection, setActiveSection] = useState('personal');

  // Synced local states to allow entering commas and spaces without immediate formatting erase
  const [skillsInput, setSkillsInput] = useState(() => resumeData.skills?.join(', ') || '');
  const [languagesInput, setLanguagesInput] = useState(() => resumeData.languages?.join(', ') || '');
  const [certificationsInput, setCertificationsInput] = useState(() => resumeData.certifications?.join(', ') || '');

  // Synchronize local inputs when parent props change (e.g. initial load or changing draft)
  useEffect(() => {
    if (resumeData.skills) {
      const parentValue = resumeData.skills.join(', ');
      const sanitizedLocal = skillsInput.trim().replace(/,$/, '').trim();
      const sanitizedParent = parentValue.trim();
      if (sanitizedLocal !== sanitizedParent) {
        setSkillsInput(parentValue);
      }
    }
  }, [resumeData.skills]);

  useEffect(() => {
    if (resumeData.languages) {
      const parentValue = resumeData.languages.join(', ');
      const sanitizedLocal = languagesInput.trim().replace(/,$/, '').trim();
      const sanitizedParent = parentValue.trim();
      if (sanitizedLocal !== sanitizedParent) {
        setLanguagesInput(parentValue);
      }
    }
  }, [resumeData.languages]);

  useEffect(() => {
    if (resumeData.certifications) {
      const parentValue = resumeData.certifications.join(', ');
      const sanitizedLocal = certificationsInput.trim().replace(/,$/, '').trim();
      const sanitizedParent = parentValue.trim();
      if (sanitizedLocal !== sanitizedParent) {
        setCertificationsInput(parentValue);
      }
    }
  }, [resumeData.certifications]);

  const toggleSection = (section) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    onChange({
      ...resumeData,
      personalInfo: {
        ...resumeData.personalInfo,
        [name]: value
      }
    });
  };

  const handleArrayFieldChange = (section, index, field, value) => {
    const updatedArray = [...resumeData[section]];
    updatedArray[index] = {
      ...updatedArray[index],
      [field]: value
    };
    onChange({
      ...resumeData,
      [section]: updatedArray
    });
  };

  const addArrayItem = (section, template) => {
    onChange({
      ...resumeData,
      [section]: [...resumeData[section], template]
    });
  };

  const removeArrayItem = (section, index) => {
    const updatedArray = resumeData[section].filter((_, i) => i !== index);
    onChange({
      ...resumeData,
      [section]: updatedArray
    });
  };

  const handleCSVChange = (section, value, setInputState) => {
    setInputState(value);
    const list = value.split(',').map(item => item.trim()).filter(item => item !== '');
    onChange({
      ...resumeData,
      [section]: list
    });
  };

  return (
    <div className="editor-sidebar no-print" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      background: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border-color)',
      padding: '20px',
      height: '100%',
      overflowY: 'auto',
      boxSizing: 'border-box'
    }}>
      
      {/* Save Status Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: '16px',
        borderBottom: '1px solid var(--border-color)',
        marginBottom: '4px',
        flexShrink: 0
      }}>
        <div className="form-group" style={{ flex: 1, marginRight: '16px' }}>
          <label htmlFor="resume-title-input" className="form-label" style={{ fontSize: '0.7rem' }}>Resume Title</label>
          <input
            id="resume-title-input"
            type="text"
            className="form-input"
            value={resumeData.title || ''}
            onChange={(e) => onChange({ ...resumeData, title: e.target.value })}
            style={{
              background: 'transparent',
              border: 'none',
              borderBottom: '1px dashed var(--accent-primary)',
              borderRadius: '0',
              padding: '4px 0',
              fontSize: '1rem',
              fontWeight: '700'
            }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <span style={{
            fontSize: '0.8rem',
            color: saveStatus === 'unsaved' ? 'var(--accent-danger)' : 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            {saveStatus === 'unsaved' && <AlertCircle size={13} />}
            {saveStatus === 'saving' && 'Saving...'}
            {saveStatus === 'saved' && (
              <>
                <Check size={13} style={{ color: 'var(--accent-success)' }} />
                Saved
              </>
            )}
            {saveStatus === 'unsaved' && 'Unsaved'}
          </span>
          <button 
            id="save-resume-action-btn"
            onClick={onSave} 
            className="btn btn-primary" 
            style={{ padding: '8px 14px', fontSize: '0.8rem', borderRadius: '6px' }}
          >
            Save Draft
          </button>
        </div>
      </div>

      {/* 1. PERSONAL INFO SECTION */}
      <div className={`accordion-panel ${activeSection === 'personal' ? 'active' : ''}`}>
        <button
          id="toggle-section-personal"
          className="accordion-header"
          onClick={() => toggleSection('personal')}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '600' }}>
            <User size={18} style={{ color: 'var(--accent-primary)' }} />
            Personal Details
          </span>
          {activeSection === 'personal' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {activeSection === 'personal' && (
          <div className="accordion-content row-grid">
            <div className="form-group col-span-2">
              <label htmlFor="fullname-input" className="form-label">Full Name</label>
              <input
                id="fullname-input"
                type="text"
                name="fullName"
                placeholder="John Doe"
                className="form-input"
                value={resumeData.personalInfo?.fullName || ''}
                onChange={handlePersonalInfoChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="personal-email-input" className="form-label">Email</label>
              <input
                id="personal-email-input"
                type="email"
                name="email"
                placeholder="john@example.com"
                className="form-input"
                value={resumeData.personalInfo?.email || ''}
                onChange={handlePersonalInfoChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="personal-phone-input" className="form-label">Phone</label>
              <input
                id="personal-phone-input"
                type="text"
                name="phone"
                placeholder="+1 555-0199"
                className="form-input"
                value={resumeData.personalInfo?.phone || ''}
                onChange={handlePersonalInfoChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="personal-location-input" className="form-label">Location</label>
              <input
                id="personal-location-input"
                type="text"
                name="location"
                placeholder="New York, NY"
                className="form-input"
                value={resumeData.personalInfo?.location || ''}
                onChange={handlePersonalInfoChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="personal-linkedin-input" className="form-label">LinkedIn</label>
              <input
                id="personal-linkedin-input"
                type="text"
                name="linkedin"
                placeholder="linkedin.com/in/johndoe"
                className="form-input"
                value={resumeData.personalInfo?.linkedin || ''}
                onChange={handlePersonalInfoChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="personal-github-input" className="form-label">GitHub</label>
              <input
                id="personal-github-input"
                type="text"
                name="github"
                placeholder="github.com/johndoe"
                className="form-input"
                value={resumeData.personalInfo?.github || ''}
                onChange={handlePersonalInfoChange}
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. SUMMARY SECTION */}
      <div className={`accordion-panel ${activeSection === 'summary' ? 'active' : ''}`}>
        <button
          id="toggle-section-summary"
          className="accordion-header"
          onClick={() => toggleSection('summary')}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '600' }}>
            <Settings size={18} style={{ color: 'var(--accent-secondary)' }} />
            Professional Summary
          </span>
          {activeSection === 'summary' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {activeSection === 'summary' && (
          <div className="accordion-content">
            <div className="form-group">
              <label htmlFor="summary-textarea" className="form-label">Profile Summary</label>
              <textarea
                id="summary-textarea"
                className="form-input form-textarea"
                placeholder="Results-driven Senior Engineer with 6+ years of experience building high-performance web apps..."
                value={resumeData.summary || ''}
                onChange={(e) => onChange({ ...resumeData, summary: e.target.value })}
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. EXPERIENCE SECTION */}
      <div className={`accordion-panel ${activeSection === 'experience' ? 'active' : ''}`}>
        <button
          id="toggle-section-experience"
          className="accordion-header"
          onClick={() => toggleSection('experience')}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '600' }}>
            <Briefcase size={18} style={{ color: 'var(--accent-primary)' }} />
            Work Experience ({resumeData.experience?.length || 0})
          </span>
          {activeSection === 'experience' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {activeSection === 'experience' && (
          <div className="accordion-content" style={{ gap: '20px' }}>
            {resumeData.experience?.map((exp, idx) => (
              <div key={idx} style={{ 
                padding: '16px', 
                border: '1px solid var(--border-color)', 
                borderRadius: '8px', 
                background: 'var(--bg-primary)', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '12px', 
                position: 'relative' 
              }}>
                <button
                  id={`remove-experience-${idx}`}
                  onClick={() => removeArrayItem('experience', idx)}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-danger)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  <Trash2 size={15} />
                </button>
                
                <h4 style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--accent-primary)', textTransform: 'uppercase' }}>Position #{idx + 1}</h4>
                
                <div className="row-grid">
                  <div className="form-group">
                    <label htmlFor={`exp-company-${idx}`} className="form-label">Company</label>
                    <input
                      id={`exp-company-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="Google"
                      value={exp.company || ''}
                      onChange={(e) => handleArrayFieldChange('experience', idx, 'company', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`exp-position-${idx}`} className="form-label">Role</label>
                    <input
                      id={`exp-position-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="Software Engineer"
                      value={exp.position || ''}
                      onChange={(e) => handleArrayFieldChange('experience', idx, 'position', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`exp-location-${idx}`} className="form-label">Location</label>
                    <input
                      id={`exp-location-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="Mountain View, CA"
                      value={exp.location || ''}
                      onChange={(e) => handleArrayFieldChange('experience', idx, 'location', e.target.value)}
                    />
                  </div>
                  <div className="form-group" style={{ display: 'flex', flexDirection: 'row', gap: '8px', alignItems: 'center', marginTop: '24px' }}>
                    <input
                      id={`exp-current-${idx}`}
                      type="checkbox"
                      checked={exp.current || false}
                      onChange={(e) => handleArrayFieldChange('experience', idx, 'current', e.target.checked)}
                      style={{ width: '15px', height: '15px', cursor: 'pointer' }}
                    />
                    <label htmlFor={`exp-current-${idx}`} style={{ fontSize: '0.8rem', fontWeight: '500', color: 'var(--text-secondary)', cursor: 'pointer' }}>Current Job</label>
                  </div>
                  <div className="form-group">
                    <label htmlFor={`exp-startdate-${idx}`} className="form-label">Start Date</label>
                    <input
                      id={`exp-startdate-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="Jan 2022"
                      value={exp.startDate || ''}
                      onChange={(e) => handleArrayFieldChange('experience', idx, 'startDate', e.target.value)}
                    />
                  </div>
                  {!exp.current && (
                    <div className="form-group">
                      <label htmlFor={`exp-enddate-${idx}`} className="form-label">End Date</label>
                      <input
                        id={`exp-enddate-${idx}`}
                        type="text"
                        className="form-input"
                        placeholder="Present"
                        value={exp.endDate || ''}
                        onChange={(e) => handleArrayFieldChange('experience', idx, 'endDate', e.target.value)}
                      />
                    </div>
                  )}
                </div>
                
                <div className="form-group" style={{ marginTop: '4px' }}>
                  <label htmlFor={`exp-desc-${idx}`} className="form-label">Description (Bullet points with •)</label>
                  <textarea
                    id={`exp-desc-${idx}`}
                    className="form-input form-textarea"
                    placeholder="• Built a search indexing microservice using Node.js reducing search delays by 40% (Y) by optimizing cache pools (Z) to boost conversions."
                    value={exp.description || ''}
                    onChange={(e) => handleArrayFieldChange('experience', idx, 'description', e.target.value)}
                  />
                </div>
              </div>
            ))}
            <button
              id="add-experience-item-btn"
              onClick={() => addArrayItem('experience', { company: '', position: '', location: '', startDate: '', endDate: '', current: false, description: '' })}
              className="btn btn-secondary"
              style={{ display: 'flex', width: '100%', gap: '8px', justifyContent: 'center', borderRadius: '8px' }}
            >
              <Plus size={16} />
              Add Experience
            </button>
          </div>
        )}
      </div>

      {/* 4. EDUCATION SECTION */}
      <div className={`accordion-panel ${activeSection === 'education' ? 'active' : ''}`}>
        <button
          id="toggle-section-education"
          className="accordion-header"
          onClick={() => toggleSection('education')}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '600' }}>
            <GraduationCap size={18} style={{ color: 'var(--accent-secondary)' }} />
            Education ({resumeData.education?.length || 0})
          </span>
          {activeSection === 'education' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {activeSection === 'education' && (
          <div className="accordion-content" style={{ gap: '20px' }}>
            {resumeData.education?.map((edu, idx) => (
              <div key={idx} style={{ 
                padding: '16px', 
                border: '1px solid var(--border-color)', 
                borderRadius: '8px', 
                background: 'var(--bg-primary)', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '12px', 
                position: 'relative' 
              }}>
                <button
                  id={`remove-education-${idx}`}
                  onClick={() => removeArrayItem('education', idx)}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-danger)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  <Trash2 size={15} />
                </button>
                
                <h4 style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--accent-secondary)', textTransform: 'uppercase' }}>Education #{idx + 1}</h4>
                
                <div className="row-grid">
                  <div className="form-group col-span-2">
                    <label htmlFor={`edu-school-${idx}`} className="form-label">School / University</label>
                    <input
                      id={`edu-school-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="University of California, Berkeley"
                      value={edu.school || ''}
                      onChange={(e) => handleArrayFieldChange('education', idx, 'school', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`edu-degree-${idx}`} className="form-label">Degree</label>
                    <input
                      id={`edu-degree-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="Bachelor of Science"
                      value={edu.degree || ''}
                      onChange={(e) => handleArrayFieldChange('education', idx, 'degree', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`edu-field-${idx}`} className="form-label">Field of Study</label>
                    <input
                      id={`edu-field-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="Computer Science"
                      value={edu.fieldOfStudy || ''}
                      onChange={(e) => handleArrayFieldChange('education', idx, 'fieldOfStudy', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`edu-start-${idx}`} className="form-label">Start Date</label>
                    <input
                      id={`edu-start-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="Sep 2018"
                      value={edu.startDate || ''}
                      onChange={(e) => handleArrayFieldChange('education', idx, 'startDate', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`edu-end-${idx}`} className="form-label">End Date</label>
                    <input
                      id={`edu-end-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="May 2022"
                      value={edu.endDate || ''}
                      onChange={(e) => handleArrayFieldChange('education', idx, 'endDate', e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="form-group" style={{ marginTop: '4px' }}>
                  <label htmlFor={`edu-desc-${idx}`} className="form-label">Achievements / Details</label>
                  <textarea
                    id={`edu-desc-${idx}`}
                    className="form-input form-textarea"
                    placeholder="Minor in Data Science. GPA: 3.8/4.0."
                    value={edu.description || ''}
                    onChange={(e) => handleArrayFieldChange('education', idx, 'description', e.target.value)}
                    style={{ minHeight: '60px' }}
                  />
                </div>
              </div>
            ))}
            <button
              id="add-education-item-btn"
              onClick={() => addArrayItem('education', { school: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '', description: '' })}
              className="btn btn-secondary"
              style={{ display: 'flex', width: '100%', gap: '8px', justifyContent: 'center', borderRadius: '8px' }}
            >
              <Plus size={16} />
              Add Education
            </button>
          </div>
        )}
      </div>

      {/* 5. PROJECTS SECTION */}
      <div className={`accordion-panel ${activeSection === 'projects' ? 'active' : ''}`}>
        <button
          id="toggle-section-projects"
          className="accordion-header"
          onClick={() => toggleSection('projects')}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '600' }}>
            <FolderGit size={18} style={{ color: 'var(--accent-primary)' }} />
            Projects ({resumeData.projects?.length || 0})
          </span>
          {activeSection === 'projects' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {activeSection === 'projects' && (
          <div className="accordion-content" style={{ gap: '20px' }}>
            {resumeData.projects?.map((proj, idx) => (
              <div key={idx} style={{ 
                padding: '16px', 
                border: '1px solid var(--border-color)', 
                borderRadius: '8px', 
                background: 'var(--bg-primary)', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '12px', 
                position: 'relative' 
              }}>
                <button
                  id={`remove-project-${idx}`}
                  onClick={() => removeArrayItem('projects', idx)}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-danger)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  <Trash2 size={15} />
                </button>
                
                <h4 style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--accent-primary)', textTransform: 'uppercase' }}>Project #{idx + 1}</h4>
                
                <div className="row-grid">
                  <div className="form-group col-span-2">
                    <label htmlFor={`proj-name-${idx}`} className="form-label">Project Name</label>
                    <input
                      id={`proj-name-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="E-Commerce API Service"
                      value={proj.name || ''}
                      onChange={(e) => handleArrayFieldChange('projects', idx, 'name', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`proj-tech-${idx}`} className="form-label">Technologies Used</label>
                    <input
                      id={`proj-tech-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="React, Redux, Node.js"
                      value={proj.technologies || ''}
                      onChange={(e) => handleArrayFieldChange('projects', idx, 'technologies', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`proj-link-${idx}`} className="form-label">Project Link</label>
                    <input
                      id={`proj-link-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="github.com/user/project"
                      value={proj.link || ''}
                      onChange={(e) => handleArrayFieldChange('projects', idx, 'link', e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="form-group" style={{ marginTop: '4px' }}>
                  <label htmlFor={`proj-desc-${idx}`} className="form-label">Description (Bullet points with •)</label>
                  <textarea
                    id={`proj-desc-${idx}`}
                    className="form-input form-textarea"
                    placeholder="• Developed modular REST APIs serving 200k daily queries, achieving 99.9% uptime by applying load balance configurations."
                    value={proj.description || ''}
                    onChange={(e) => handleArrayFieldChange('projects', idx, 'description', e.target.value)}
                    style={{ minHeight: '60px' }}
                  />
                </div>
              </div>
            ))}
            <button
              id="add-project-item-btn"
              onClick={() => addArrayItem('projects', { name: '', description: '', technologies: '', link: '' })}
              className="btn btn-secondary"
              style={{ display: 'flex', width: '100%', gap: '8px', justifyContent: 'center', borderRadius: '8px' }}
            >
              <Plus size={16} />
              Add Project
            </button>
          </div>
        )}
      </div>

      {/* 6. ORGANISATIONS SECTION */}
      <div className={`accordion-panel ${activeSection === 'organisations' ? 'active' : ''}`}>
        <button
          id="toggle-section-organisations"
          className="accordion-header"
          onClick={() => toggleSection('organisations')}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '600' }}>
            <Briefcase size={18} style={{ color: 'var(--accent-secondary)' }} />
            Organizations & Activities ({resumeData.organisations?.length || 0})
          </span>
          {activeSection === 'organisations' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {activeSection === 'organisations' && (
          <div className="accordion-content" style={{ gap: '20px' }}>
            {resumeData.organisations?.map((org, idx) => (
              <div key={idx} style={{ 
                padding: '16px', 
                border: '1px solid var(--border-color)', 
                borderRadius: '8px', 
                background: 'var(--bg-primary)', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '12px', 
                position: 'relative' 
              }}>
                <button
                  id={`remove-organisation-${idx}`}
                  onClick={() => removeArrayItem('organisations', idx)}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-danger)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  <Trash2 size={15} />
                </button>
                
                <h4 style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--accent-secondary)', textTransform: 'uppercase' }}>Organization #{idx + 1}</h4>
                
                <div className="row-grid">
                  <div className="form-group col-span-2">
                    <label htmlFor={`org-name-${idx}`} className="form-label">Organization Name</label>
                    <input
                      id={`org-name-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="Computer Science Club"
                      value={org.name || ''}
                      onChange={(e) => handleArrayFieldChange('organisations', idx, 'name', e.target.value)}
                    />
                  </div>
                  <div className="form-group col-span-2">
                    <label htmlFor={`org-role-${idx}`} className="form-label">Role / Position</label>
                    <input
                      id={`org-role-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="Lead Coordinator"
                      value={org.role || ''}
                      onChange={(e) => handleArrayFieldChange('organisations', idx, 'role', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`org-start-${idx}`} className="form-label">Start Date</label>
                    <input
                      id={`org-start-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="Sep 2023"
                      value={org.startDate || ''}
                      onChange={(e) => handleArrayFieldChange('organisations', idx, 'startDate', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`org-end-${idx}`} className="form-label">End Date</label>
                    <input
                      id={`org-end-${idx}`}
                      type="text"
                      className="form-input"
                      placeholder="Present"
                      value={org.endDate || ''}
                      onChange={(e) => handleArrayFieldChange('organisations', idx, 'endDate', e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="form-group" style={{ marginTop: '4px' }}>
                  <label htmlFor={`org-desc-${idx}`} className="form-label">Description / Work done</label>
                  <textarea
                    id={`org-desc-${idx}`}
                    className="form-input form-textarea"
                    placeholder="• Organized 3 national hackathons with 500+ participants. Managed team allocations and project reviewers."
                    value={org.description || ''}
                    onChange={(e) => handleArrayFieldChange('organisations', idx, 'description', e.target.value)}
                    style={{ minHeight: '60px' }}
                  />
                </div>
              </div>
            ))}
            <button
              id="add-organisation-item-btn"
              onClick={() => addArrayItem('organisations', { name: '', role: '', startDate: '', endDate: '', description: '' })}
              className="btn btn-secondary"
              style={{ display: 'flex', width: '100%', gap: '8px', justifyContent: 'center', borderRadius: '8px' }}
            >
              <Plus size={16} />
              Add Organization
            </button>
          </div>
        )}
      </div>

      {/* 7. SKILLS & OTHER DETAILS SECTION */}
      <div className={`accordion-panel ${activeSection === 'skills' ? 'active' : ''}`}>
        <button
          id="toggle-section-skills"
          className="accordion-header"
          onClick={() => toggleSection('skills')}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '600' }}>
            <Sparkles size={18} style={{ color: 'var(--accent-primary)' }} />
            Skills & Other Details
          </span>
          {activeSection === 'skills' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {activeSection === 'skills' && (
          <div className="accordion-content">
            <div className="form-group">
              <label htmlFor="skills-csv-input" className="form-label">Technical Skills (Comma separated)</label>
              <input
                id="skills-csv-input"
                type="text"
                className="form-input"
                placeholder="JavaScript, React, Node.js, Express, MongoDB, Git"
                value={skillsInput}
                onChange={(e) => handleCSVChange('skills', e.target.value, setSkillsInput)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="languages-csv-input" className="form-label">Languages (Comma separated)</label>
              <input
                id="languages-csv-input"
                type="text"
                className="form-input"
                placeholder="English, Spanish, French"
                value={languagesInput}
                onChange={(e) => handleCSVChange('languages', e.target.value, setLanguagesInput)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="certifications-csv-input" className="form-label">Certifications (Comma separated)</label>
              <input
                id="certifications-csv-input"
                type="text"
                className="form-input"
                placeholder="AWS Solution Architect, Scrum Master"
                value={certificationsInput}
                onChange={(e) => handleCSVChange('certifications', e.target.value, setCertificationsInput)}
              />
            </div>
          </div>
        )}
      </div>
      
    </div>
  );
};

export default ResumeForm;
