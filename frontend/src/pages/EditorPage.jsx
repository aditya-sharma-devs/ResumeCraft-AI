import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { API_BASE } from '../config/api';
import ResumeForm from '../components/ResumeForm';
import ResumePreview from '../components/ResumePreview';
import ChatBot from '../components/ChatBot';
import { ArrowLeft, Printer, Type, LayoutGrid, CheckCircle } from 'lucide-react';

const EditorPage = () => {
  const { id } = useParams();
  const { authHeader } = useAuth();
  
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Customization Options
  const [fontType, setFontType] = useState('sans');
  const [compactMode, setCompactMode] = useState(false);
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saved', 'saving', 'unsaved'
  
  const saveTimeoutRef = useRef(null);

  // Fetch Resume Data on Mount
  useEffect(() => {
    const fetchResume = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE}/api/resumes/${id}`, {
          headers: {
            ...authHeader()
          }
        });

        if (!response.ok) {
          throw new Error('Failed to load resume data');
        }

        const data = await response.json();
        // Safe default fallbacks to prevent destructuring or array spreading crashes
        const sanitized = {
          ...data,
          personalInfo: data.personalInfo || {},
          summary: data.summary || '',
          experience: data.experience || [],
          education: data.education || [],
          projects: data.projects || [],
          skills: data.skills || [],
          organisations: data.organisations || [],
          languages: data.languages || [],
          certifications: data.certifications || []
        };
        setResumeData(sanitized);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id]);

  // Handle Resume Data Changes
  const handleDataChange = (updatedData) => {
    setResumeData(updatedData);
    setSaveStatus('unsaved');

    // Debounced Auto-Save (3 seconds)
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(() => {
      autoSaveResume(updatedData);
    }, 3000);
  };

  // Auto-Save Function
  const autoSaveResume = async (dataToSave) => {
    setSaveStatus('saving');
    try {
      const response = await fetch(`${API_BASE}/api/resumes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...authHeader()
        },
        body: JSON.stringify(dataToSave)
      });

      if (!response.ok) {
        throw new Error('Failed to auto-save');
      }

      setSaveStatus('saved');
    } catch (err) {
      console.error('Auto-save error:', err);
      setSaveStatus('unsaved');
    }
  };

  // Explicit Save Function
  const handleManualSave = async () => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    setSaveStatus('saving');
    try {
      const response = await fetch(`${API_BASE}/api/resumes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...authHeader()
        },
        body: JSON.stringify(resumeData)
      });

      if (!response.ok) {
        throw new Error('Failed to save draft');
      }

      setSaveStatus('saved');
    } catch (err) {
      alert(`Save error: ${err.message}`);
      setSaveStatus('unsaved');
    }
  };

  // Print/Download PDF Trigger
  const handlePrint = () => {
    // Save draft first to keep it safe
    handleManualSave().then(() => {
      window.print();
    });
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 120px)',
        gap: '12px'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '4px solid var(--border-color)',
          borderTopColor: 'var(--accent-primary)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <span style={{ color: 'var(--text-muted)' }}>Loading resume editor...</span>
      </div>
    );
  }

  if (error || !resumeData) {
    return (
      <div style={{ padding: '40px 24px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--accent-danger)', marginBottom: '12px' }}>Error Loading Resume</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>{error || 'The resume could not be retrieved.'}</p>
        <Link to="/dashboard" className="btn btn-primary">Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="fade-in editor-page-container" style={{ 
      padding: '24px', 
      boxSizing: 'border-box'
    }}>
      
      {/* Editor Settings / Control Bar */}
      <div className="glass-panel no-print editor-settings-bar" style={{
        marginBottom: '16px',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0
      }}>
        
        {/* Left Side: Back Link */}
        <Link to="/dashboard" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem',
          fontWeight: '500'
        }}>
          <ArrowLeft size={16} />
          Dashboard
        </Link>

        {/* Center Side: Styling Controls */}
        <div className="editor-settings-controls">
          
          {/* Font Selection */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
            <Type size={15} style={{ color: 'var(--text-muted)' }} />
            <span style={{ color: 'var(--text-secondary)' }}>Font Style:</span>
            <select
              id="editor-font-select"
              value={fontType}
              onChange={(e) => setFontType(e.target.value)}
              style={{
                padding: '6px 10px',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-tertiary)',
                fontSize: '0.85rem',
                color: 'var(--text-primary)',
                outline: 'none'
              }}
            >
              <option value="sans">Sans-Serif (Arial)</option>
              <option value="serif">Serif (Georgia)</option>
            </select>
          </div>

          {/* Spacing Selection */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
            <LayoutGrid size={15} style={{ color: 'var(--text-muted)' }} />
            <span style={{ color: 'var(--text-secondary)' }}>Margins:</span>
            <select
              id="editor-spacing-select"
              value={compactMode ? 'compact' : 'standard'}
              onChange={(e) => setCompactMode(e.target.value === 'compact')}
              style={{
                padding: '6px 10px',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-tertiary)',
                fontSize: '0.85rem',
                color: 'var(--text-primary)',
                outline: 'none'
              }}
            >
              <option value="standard">Standard spacing</option>
              <option value="compact">Compact spacing</option>
            </select>
          </div>
        </div>

        {/* Right Side: Print Trigger */}
        <button
          id="trigger-print-btn"
          onClick={handlePrint}
          className="btn btn-accent"
          style={{
            padding: '8px 16px',
            fontSize: '0.85rem',
            borderRadius: '6px'
          }}
        >
          <Printer size={16} />
          Print / Save PDF
        </button>

      </div>

      {/* Editor Split Layout */}
      <div className="editor-layout">
        {/* Form Inputs (Left Column) */}
        <div className="editor-column-form">
          <ResumeForm
            resumeData={resumeData}
            onChange={handleDataChange}
            onSave={handleManualSave}
            saveStatus={saveStatus}
          />
        </div>

        {/* Live A4 Print Sheet Preview (Right Column) */}
        <div className="editor-column-preview">
          <ResumePreview
            resumeData={resumeData}
            fontType={fontType}
            compactMode={compactMode}
          />
        </div>
      </div>

      {/* Gemini Chat Assistant Floating Overlay */}
      <ChatBot resumeData={resumeData} />

    </div>
  );
};

export default EditorPage;
