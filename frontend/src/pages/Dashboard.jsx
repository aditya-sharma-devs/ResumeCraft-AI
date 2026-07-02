import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FileText, Plus, Edit2, Trash2, Calendar, FileDown, Sparkles } from 'lucide-react';
import { API_BASE } from '../config/api';

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [loadingResumes, setLoadingResumes] = useState(true);
  const [error, setError] = useState('');
  const { authHeader } = useAuth();
  const navigate = useNavigate();

  const fetchResumes = async () => {
    try {
      setLoadingResumes(true);
      const response = await fetch(`${API_BASE}/api/resumes`, {
        headers: {
          ...authHeader(),
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch resumes');
      }

      const data = await response.json();
      setResumes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingResumes(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleCreateResume = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/resumes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeader(),
        },
        body: JSON.stringify({
          title: 'My Professional Resume',
          personalInfo: {
            fullName: '',
            jobTitle: '',
            email: '',
            phone: '',
            location: '',
            website: '',
            linkedin: '',
            github: '',
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create new resume');
      }

      const newResume = await response.json();
      navigate(`/editor/${newResume._id}`);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteResume = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this resume?')) {
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/api/resumes/${id}`, {
        method: 'DELETE',
        headers: {
          ...authHeader(),
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete resume');
      }

      setResumes((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="fade-in" style={{
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '40px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '32px'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Your Resume Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your saved resume drafts and build new ones.</p>
        </div>

        <button 
          id="create-resume-btn"
          onClick={handleCreateResume} 
          className="btn btn-primary"
          style={{ padding: '12px 20px', borderRadius: '8px' }}
        >
          <Plus size={18} />
          Create New Resume
        </button>
      </div>

      {loadingResumes ? (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '200px',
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
          <span style={{ color: 'var(--text-muted)' }}>Loading your resumes...</span>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      ) : error ? (
        <div style={{
          padding: '20px',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          borderRadius: '8px',
          color: 'var(--accent-danger)'
        }}>
          <p>Error loading resumes: {error}</p>
        </div>
      ) : resumes.length === 0 ? (
        <div className="glass-panel" style={{
          padding: '60px 20px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px'
        }}>
          <div className="grad-bg" style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: 'var(--card-shadow)'
          }}>
            <FileText size={32} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '6px' }}>No resumes found</h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '400px' }}>
              Create your first ATS-optimized resume draft to get started. You can use our built-in AI reviewer.
            </p>
          </div>
          <button 
            id="first-resume-btn"
            onClick={handleCreateResume} 
            className="btn btn-primary"
            style={{ padding: '12px 24px' }}
          >
            <Plus size={18} />
            Create First Resume
          </button>
        </div>
      ) : (
        <div className="resumes-grid">
          {resumes.map((resume) => (
            <div 
              key={resume._id} 
              className="glass-card animate-hover"
              onClick={() => navigate(`/editor/${resume._id}`)}
              style={{
                padding: '28px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                textAlign: 'left',
                position: 'relative',
                boxSizing: 'border-box',
                height: '250px',
                minWidth: 0
              }}
            >
              {/* Card Header: Icon & Delete */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="grad-bg" style={{
                  padding: '12px',
                  borderRadius: '12px',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 10px rgba(99, 102, 241, 0.2)'
                }}>
                  <FileText size={22} />
                </div>
                <button
                  id={`delete-resume-${resume._id}`}
                  onClick={(e) => handleDeleteResume(resume._id, e)}
                  style={{
                    padding: '8px',
                    borderRadius: '8px',
                    color: 'var(--text-muted)',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--accent-danger)';
                    e.currentTarget.style.background = 'rgba(239, 68, 68, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-muted)';
                    e.currentTarget.style.background = 'transparent';
                  }}
                  title="Delete Resume"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Card Content: Title & Subtitle */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: 0 }}>
                <h3 style={{ 
                  fontSize: '1.25rem', 
                  fontWeight: '700', 
                  color: 'var(--text-primary)',
                  margin: 0,
                  textOverflow: 'ellipsis', 
                  overflow: 'hidden', 
                  whiteSpace: 'nowrap' 
                }}>
                  {resume.title}
                </h3>
                <p style={{ 
                  fontSize: '0.9rem', 
                  color: 'var(--text-secondary)',
                  margin: 0,
                  fontWeight: '500',
                  textOverflow: 'ellipsis', 
                  overflow: 'hidden', 
                  whiteSpace: 'nowrap'
                }}>
                  {resume.personalInfo?.fullName || 'No name set'}
                </p>
                <p style={{ 
                  fontSize: '0.8rem', 
                  color: 'var(--accent-primary)',
                  margin: 0,
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  textOverflow: 'ellipsis', 
                  overflow: 'hidden', 
                  whiteSpace: 'nowrap'
                }}>
                  {resume.personalInfo?.jobTitle || 'No title set'}
                </p>
              </div>

              {/* Card Footer: Metadata & Actions */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '16px',
                marginTop: '10px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={14} />
                  <span>{formatDate(resume.updatedAt)}</span>
                </div>
                <span className="grad-text" style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Edit Draft →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
