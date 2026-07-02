import React from 'react';

const ResumePreview = ({ resumeData, fontType = 'sans', compactMode = false }) => {
  const { personalInfo, summary, experience, education, projects, organisations, skills, languages, certifications } = resumeData;

  const fontStyle = fontType === 'serif' 
    ? 'Georgia, "Times New Roman", Times, serif' 
    : 'Arial, Helvetica, sans-serif';

  const spacing = compactMode ? {
    sectionGap: '10px',
    itemGap: '6px',
    padding: '24px',
    fontSizeMultiplier: 0.9
  } : {
    sectionGap: '16px',
    itemGap: '12px',
    padding: '40px',
    fontSizeMultiplier: 1.0
  };

  const getLines = (text) => {
    if (!text) return [];
    return text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  };

  const formatUrl = (url) => {
    if (!url) return '';
    const trimmed = url.trim();
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      return trimmed;
    }
    return `https://${trimmed}`;
  };

  return (
    <div className="preview-container" style={{
      flex: 1,
      height: '100%',
      overflowY: 'auto',
      padding: '20px',
      background: 'var(--bg-tertiary)',
      display: 'flex',
      justifyContent: 'center',
      boxSizing: 'border-box'
    }}>
      {/* Printable Sheet Wrapper */}
      <div 
        className="resume-print-sheet" 
        style={{
          width: '100%',
          maxWidth: '800px',
          minHeight: '1050px', // Standard A4 ratio
          background: '#ffffff',
          color: '#000000',
          padding: spacing.padding,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          borderRadius: '4px',
          textAlign: 'left',
          fontFamily: fontStyle,
          fontSize: `${10 * spacing.fontSizeMultiplier}pt`,
          lineHeight: '1.4',
          display: 'flex',
          flexDirection: 'column',
          gap: spacing.sectionGap,
          transition: 'all 0.3s ease',
          boxSizing: 'border-box'
        }}
      >
        {/* Header Block */}
        <div className="resume-header" style={{ textAlign: 'center', borderBottom: '1px solid #000000', paddingBottom: '8px' }}>
          <h1 style={{ 
            fontSize: `${18 * spacing.fontSizeMultiplier}pt`, 
            fontWeight: 'bold', 
            margin: '0 0 4px 0', 
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            {personalInfo?.fullName || 'YOUR NAME'}
          </h1>

          <div className="contact-info" style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            justifyContent: 'center', 
            gap: '8px', 
            fontSize: `${9 * spacing.fontSizeMultiplier}pt`,
            color: '#444444'
          }}>
            {personalInfo?.email && <span>{personalInfo.email}</span>}
            {personalInfo?.phone && <span>{personalInfo.phone}</span>}
            {personalInfo?.location && <span>{personalInfo.location}</span>}

            {personalInfo?.linkedin && (
              <a href={formatUrl(personalInfo.linkedin)} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: '#000' }}>
                LinkedIn
              </a>
            )}
            {personalInfo?.github && (
              <a href={formatUrl(personalInfo.github)} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: '#000' }}>
                GitHub
              </a>
            )}
          </div>
        </div>

        {/* Summary Block */}
        {summary && (
          <div className="resume-section">
            <h2 className="resume-section-title" style={{ 
              fontSize: `${11 * spacing.fontSizeMultiplier}pt`, 
              fontWeight: 'bold', 
              textTransform: 'uppercase', 
              borderBottom: '1px solid #333333', 
              marginBottom: '6px',
              paddingBottom: '2px'
            }}>
              Professional Summary
            </h2>
            <p style={{ margin: '0', textAlign: 'justify' }}>{summary}</p>
          </div>
        )}

        {/* Work Experience Block */}
        {experience && experience.length > 0 && (
          <div className="resume-section">
            <h2 className="resume-section-title" style={{ 
              fontSize: `${11 * spacing.fontSizeMultiplier}pt`, 
              fontWeight: 'bold', 
              textTransform: 'uppercase', 
              borderBottom: '1px solid #333333', 
              marginBottom: '6px',
              paddingBottom: '2px'
            }}>
              Professional Experience
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.itemGap }}>
              {experience.map((exp, idx) => (
                <div key={idx} className="resume-experience-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                    <span>{exp.position ? `${exp.position}` : ''}{exp.company ? ` • ${exp.company}` : ''}</span>
                    <span>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  {exp.location && (
                    <div style={{ fontSize: `${8.5 * spacing.fontSizeMultiplier}pt`, fontStyle: 'italic', color: '#444' }}>
                      {exp.location}
                    </div>
                  )}
                  {exp.description && (
                    <div style={{ marginTop: '4px' }}>
                      {getLines(exp.description).map((line, lIdx) => (
                        <div key={lIdx} style={{ margin: '2px 0 0 0', textIndent: '-10px', paddingLeft: '10px' }}>
                          {line.startsWith('•') ? line : `• ${line}`}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects Block */}
        {projects && projects.length > 0 && (
          <div className="resume-section">
            <h2 className="resume-section-title" style={{ 
              fontSize: `${11 * spacing.fontSizeMultiplier}pt`, 
              fontWeight: 'bold', 
              textTransform: 'uppercase', 
              borderBottom: '1px solid #333333', 
              marginBottom: '6px',
              paddingBottom: '2px'
            }}>
              Key Projects
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.itemGap }}>
              {projects.map((proj, idx) => (
                <div key={idx} className="resume-project-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                    <span>
                      {proj.name}
                      {proj.technologies && <span style={{ fontWeight: 'normal', fontSize: `${9 * spacing.fontSizeMultiplier}pt`, fontStyle: 'italic' }}> ({proj.technologies})</span>}
                    </span>
                    {proj.link && (
                      <span style={{ fontSize: `${9 * spacing.fontSizeMultiplier}pt`, fontWeight: 'normal' }}>
                        <a href={formatUrl(proj.link)} target="_blank" rel="noreferrer" style={{ color: '#000', textDecoration: 'underline' }}>Link</a>
                      </span>
                    )}
                  </div>
                  {proj.description && (
                    <div style={{ marginTop: '2px' }}>
                      {getLines(proj.description).map((line, lIdx) => (
                        <div key={lIdx} style={{ margin: '1px 0 0 0', textIndent: '-10px', paddingLeft: '10px' }}>
                          {line.startsWith('•') ? line : `• ${line}`}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Organizations Block */}
        {organisations && organisations.length > 0 && (
          <div className="resume-section">
            <h2 className="resume-section-title" style={{ 
              fontSize: `${11 * spacing.fontSizeMultiplier}pt`, 
              fontWeight: 'bold', 
              textTransform: 'uppercase', 
              borderBottom: '1px solid #333333', 
              marginBottom: '6px',
              paddingBottom: '2px'
            }}>
              Organizations & Activities
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.itemGap }}>
              {organisations.map((org, idx) => (
                <div key={idx} className="resume-section-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                    <span>{org.role ? `${org.role}` : ''}{org.name ? ` • ${org.name}` : ''}</span>
                    <span>{org.startDate} – {org.endDate}</span>
                  </div>
                  {org.description && (
                    <div style={{ marginTop: '2px' }}>
                      {getLines(org.description).map((line, lIdx) => (
                        <div key={lIdx} style={{ margin: '1px 0 0 0', textIndent: '-10px', paddingLeft: '10px' }}>
                          {line.startsWith('•') ? line : `• ${line}`}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education Block */}
        {education && education.length > 0 && (
          <div className="resume-section">
            <h2 className="resume-section-title" style={{ 
              fontSize: `${11 * spacing.fontSizeMultiplier}pt`, 
              fontWeight: 'bold', 
              textTransform: 'uppercase', 
              borderBottom: '1px solid #333333', 
              marginBottom: '6px',
              paddingBottom: '2px'
            }}>
              Education
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.itemGap }}>
              {education.map((edu, idx) => (
                <div key={idx} className="resume-education-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                    <span>{edu.school}</span>
                    <span>{edu.startDate} – {edu.endDate}</span>
                  </div>
                  <div style={{ fontStyle: 'italic' }}>
                    {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                  </div>
                  {edu.description && <p style={{ margin: '2px 0 0 0', fontSize: `${9 * spacing.fontSizeMultiplier}pt` }}>{edu.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills Block */}
        {skills && skills.length > 0 && (
          <div className="resume-section">
            <h2 className="resume-section-title" style={{ 
              fontSize: `${11 * spacing.fontSizeMultiplier}pt`, 
              fontWeight: 'bold', 
              textTransform: 'uppercase', 
              borderBottom: '1px solid #333333', 
              marginBottom: '6px',
              paddingBottom: '2px'
            }}>
              Skills
            </h2>
            <p style={{ margin: '0' }}>
              <strong>Technical Skills:</strong> {skills.join(', ')}
            </p>
          </div>
        )}

        {/* Languages & Certifications row */}
        {(languages?.length > 0 || certifications?.length > 0) && (
          <div style={{ display: 'grid', gridTemplateColumns: languages?.length > 0 && certifications?.length > 0 ? '1fr 1fr' : '1fr', gap: '20px' }}>
            {languages && languages.length > 0 && (
              <div className="resume-section">
                <h2 className="resume-section-title" style={{ 
                  fontSize: `${11 * spacing.fontSizeMultiplier}pt`, 
                  fontWeight: 'bold', 
                  textTransform: 'uppercase', 
                  borderBottom: '1px solid #333333', 
                  marginBottom: '6px',
                  paddingBottom: '2px'
                }}>
                  Languages
                </h2>
                <p style={{ margin: '0' }}>{languages.join(', ')}</p>
              </div>
            )}
            {certifications && certifications.length > 0 && (
              <div className="resume-section">
                <h2 className="resume-section-title" style={{ 
                  fontSize: `${11 * spacing.fontSizeMultiplier}pt`, 
                  fontWeight: 'bold', 
                  textTransform: 'uppercase', 
                  borderBottom: '1px solid #333333', 
                  marginBottom: '6px',
                  paddingBottom: '2px'
                }}>
                  Certifications
                </h2>
                <p style={{ margin: '0' }}>{certifications.join(', ')}</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default ResumePreview;
