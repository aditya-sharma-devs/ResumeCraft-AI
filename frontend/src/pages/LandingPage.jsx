import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FileText, Cpu, CheckCircle2, ShieldAlert, Sparkles, 
  ArrowRight, FileSpreadsheet, MessageSquareCode, DownloadCloud, 
  HelpCircle, ChevronDown, ChevronUp 
} from 'lucide-react';

const LandingPage = () => {
  const { user } = useAuth();
  
  // Interactive Typing Loop Mock Profiles
  const profiles = [
    {
      name: "Jane Doe",
      title: "Senior Web Architect",
      email: "jane.doe@gmail.com",
      location: "San Francisco, CA",
      summary: "Led frontend architecture redesign (React/Vite) driving 35% faster page loads. Implemented headless CMS to scale content delivery.",
      skills: ["React", "Node.js", "TypeScript"]
    },
    {
      name: "Alex Rivera",
      title: "AI Research Engineer",
      email: "rivera.alex@mit.edu",
      location: "Boston, MA",
      summary: "Fine-tuned custom LLM models yielding a 20% increase in retrieval precision. Built real-time inference GPU pipelines.",
      skills: ["Python", "PyTorch", "HuggingFace"]
    },
    {
      name: "Sarah Chen",
      title: "Lead Product Manager",
      email: "schen@apextech.co",
      location: "New York, NY",
      summary: "Launched new SaaS billing dashboard reducing subscriber churn by 12%. Defined product roadmap across 4 engineering pods.",
      skills: ["SaaS Metrics", "SQL", "Agile Roadmap"]
    }
  ];

  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % profiles.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const activeProfile = profiles[currentIdx];

  // FAQ Accordion State
  const [faqOpen, setFaqOpen] = useState(null);

  const toggleFaq = (index) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  const faqs = [
    {
      q: "What makes a resume 'ATS-Friendly'?",
      a: "Applicant Tracking Systems (ATS) read resumes in plain text formats. They break down if a resume has complex multi-column grid tables, graphics, progress bars, or scanned images. ResumeCraft AI uses structured layout grids and compiles standard text elements to guarantee that database screeners can parse 100% of your keywords."
    },
    {
      q: "Can I use my own Gemini API Key?",
      a: "Yes! Click the settings gear icon in the Chat Assistant drawer to paste your custom Gemini Key. It is saved in your browser's local storage and overrides the backend key so you can bypass global rate limits."
    },
    {
      q: "Does downloading the PDF preserve links?",
      a: "Yes, all links (GitHub, LinkedIn, Portfolio) rendered in the resume sheet are fully clickable in the downloaded PDF. We trim duplicate protocols to prevent routing errors in browsers."
    },
    {
      q: "Is my personal data secure?",
      a: "Absolutely. All resume drafts are stored in your secure account. Your personal details are never used for training models or sold to third parties."
    }
  ];

  const features = [
    {
      icon: <ShieldAlert size={24} className="grad-text" style={{ stroke: 'var(--accent-primary)' }} />,
      title: "100% ATS Friendly",
      desc: "ATS scanners fail on graphics. Our templates use semantic, copy-pasteable standard typography to secure top-tier keyword parser scoring."
    },
    {
      icon: <Cpu size={24} className="grad-text" style={{ stroke: 'var(--accent-secondary)' }} />,
      title: "AI Recruiter Chatbot",
      desc: "Get suggestions from Gemini AI on the spot. Audit phrasing, improve bullet points using Google's X-Y-Z formula, and review missing skills."
    },
    {
      icon: <CheckCircle2 size={24} className="grad-text" style={{ stroke: 'var(--accent-success)' }} />,
      title: "Clickable PDF Export",
      desc: "Download print-optimized vector text PDFs with clickable project and profile links. No blurry renders, perfect for email submissions."
    },
    {
      icon: <Sparkles size={24} className="grad-text" style={{ stroke: 'var(--accent-primary)' }} />,
      title: "Modern Aesthetics",
      desc: "Toggle between Dark and Light mode. Features a clean, locked relative viewport dashboard, responsive inputs, and smooth transitions."
    }
  ];

  return (
    <div className="fade-in" style={{
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '40px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '90px',
      overflowX: 'hidden'
    }}>
      {/* Hero Section */}
      <section style={{
        textAlign: 'center',
        padding: '80px 20px 60px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '28px',
        position: 'relative'
      }}>
        {/* Pulsing ambient background glow */}
        <div className="ambient-glow" style={{
          position: 'absolute',
          top: '-15%',
          left: '50%',
          width: '450px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.18) 0%, rgba(6, 182, 212, 0.05) 70%, transparent 100%)',
          filter: 'blur(50px)',
          zIndex: -1,
          borderRadius: '50%'
        }} />

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 16px',
          background: 'var(--bg-tertiary)',
          border: '1px solid var(--border-color)',
          borderRadius: '30px',
          fontSize: '0.85rem',
          fontWeight: '600',
          color: 'var(--accent-primary)',
          boxShadow: 'var(--glass-shadow)'
        }}>
          <Sparkles size={14} />
          <span>Vite + MERN + Gemini AI Integration</span>
        </div>

        <h1 className="shimmer-text-grad" style={{
          fontSize: 'clamp(1.8rem, 5vw, 4rem)',
          fontWeight: '900',
          lineHeight: '1.1',
          letterSpacing: '-2px',
          maxWidth: '950px'
        }}>
          Create Interview-Winning ATS-Friendly Resumes
        </h1>
        
        <p style={{
          fontSize: 'clamp(0.95rem, 2vw, 1.25rem)',
          color: 'var(--text-secondary)',
          maxWidth: '700px',
          lineHeight: '1.6'
        }}>
          Optimize your content for parsers and impress human hiring managers. Access built-in Gemini AI reviews, structural checks, and export selectable text PDFs.
        </p>

        <div className="hero-buttons">
          <Link to={user ? "/dashboard" : "/signup"} className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '1.05rem', borderRadius: '8px' }}>
            {user ? "Go to Dashboard" : "Build My Resume - Free"}
            <ArrowRight size={18} />
          </Link>
          <a href="#features" className="btn btn-secondary" style={{ padding: '14px 28px', fontSize: '1.05rem', borderRadius: '8px' }}>
            Explore Features
          </a>
        </div>
      </section>

      {/* Interactive Mock Workspace Section */}
      <section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
          ✨ Loop Demonstration: Live rendering as you type
        </p>
        <div className="glass-panel floating-mock" style={{
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--card-shadow)',
          width: '100%',
          maxWidth: '1000px',
          overflow: 'hidden',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: '16px',
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '12px',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-danger)' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#eab308' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-success)' }}></div>
              <span className="hide-mobile" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '12px', fontFamily: 'monospace' }}>resume-editor-v1.0.js</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: '600' }}>
              <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-primary)', animation: 'pulse 1.5s infinite' }}></span>
              Active Profile: {activeProfile.name}
            </div>
          </div>

          <div className="landing-mock-grid" style={{ minHeight: '320px' }}>
            {/* Mock Editor Panel */}
            <div className="landing-mock-editor">
              <h4 style={{ fontSize: '0.9rem', color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: 0, fontWeight: '700' }}>Interactive Form</h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-muted)' }}>CANDIDATE NAME / TITLE</span>
                <div style={{ height: '35px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '6px', display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '600' }}>
                  {activeProfile.name} | {activeProfile.title}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-muted)' }}>PROFESSIONAL SUMMARY</span>
                <div style={{ minHeight: '80px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '6px', display: 'flex', padding: '10px 12px', fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                  {activeProfile.summary}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-muted)' }}>CORE SKILLS</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {activeProfile.skills.map((skill, sIdx) => (
                    <div key={sIdx} style={{ flex: 1, height: '35px', background: 'rgba(99, 102, 241, 0.08)', border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: '600' }}>
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mock Preview Sheet Panel (White A4 representation) */}
            <div className="landing-mock-preview" style={{ transition: 'all 0.3s' }}>
              <div style={{ textAlign: 'center', borderBottom: '1px solid #111', paddingBottom: '8px' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#000', margin: '0 0 2px 0', letterSpacing: '0.5px' }}>{activeProfile.name.toUpperCase()}</h3>
                <p style={{ fontSize: '0.725rem', color: '#555', margin: 0 }}>
                  {activeProfile.email} • {activeProfile.location} • github.com/candidate
                </p>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                <div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: '800', borderBottom: '1px solid #333', margin: '0 0 6px 0', paddingBottom: '2px', color: '#000' }}>PROFESSIONAL SUMMARY</h4>
                  <p style={{ fontSize: '0.725rem', color: '#222', margin: 0, lineHeight: '1.4' }}>{activeProfile.summary}</p>
                </div>

                <div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: '800', borderBottom: '1px solid #333', margin: '0 0 6px 0', paddingBottom: '2px', color: '#000' }}>CORE SKILLS</h4>
                  <p style={{ fontSize: '0.725rem', color: '#222', margin: 0, fontWeight: '600' }}>
                    {activeProfile.skills.join(' • ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Workflow Steps */}
      <section style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '40px',
        padding: '20px 0'
      }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '10px' }}>Build Your Resume in 3 Easy Steps</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '550px', margin: '0 auto' }}>An optimized resume workflow engineered to take you from a blank screen to a job interview invitation.</p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '30px'
        }}>
          {/* Step 1 */}
          <div className="glass-card landing-step-card" style={{ padding: '36px 30px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '24px', right: '30px', fontSize: '2.5rem', fontWeight: '900', color: 'rgba(99, 102, 241, 0.15)' }}>01</div>
            <div className="grad-bg" style={{ width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', boxShadow: '0 4px 10px rgba(99, 102, 241, 0.2)' }}>
              <FileSpreadsheet size={22} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', margin: 0 }}>Input Structured Details</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
              Type out your job experience, education, languages, and organizations into our structured form modules.
            </p>
          </div>

          {/* Step 2 */}
          <div className="glass-card landing-step-card" style={{ padding: '36px 30px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '24px', right: '30px', fontSize: '2.5rem', fontWeight: '900', color: 'rgba(6, 182, 212, 0.15)' }}>02</div>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg, var(--accent-secondary) 0%, #0891b2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', boxShadow: '0 4px 10px rgba(6, 182, 212, 0.2)' }}>
              <MessageSquareCode size={22} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', margin: 0 }}>Audit with Gemini AI</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
              Use the chatbot to rewrite bullet points using the Google X-Y-Z formula, search missing keywords, and grade your ATS score.
            </p>
          </div>

          {/* Step 3 */}
          <div className="glass-card landing-step-card" style={{ padding: '36px 30px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '24px', right: '30px', fontSize: '2.5rem', fontWeight: '900', color: 'rgba(16, 185, 129, 0.15)' }}>03</div>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg, var(--accent-success) 0%, #047857 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', boxShadow: '0 4px 10px rgba(16, 185, 129, 0.2)' }}>
              <DownloadCloud size={22} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', margin: 0 }}>Export Clickable PDF</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
              Download your optimized resume with vector-rendered text and fully active outbound links, ready for submission.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '40px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '10px' }}>Features Optimized for Your Job Search</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '550px', margin: '0 auto' }}>We built our tool to skip the fluff. Get straight to writing resumes that pass database checkers and recruiters' screens.</p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '30px'
        }}>
          {features.map((f, i) => (
            <div key={i} className="glass-card feature-card-glow" style={{
              padding: '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              textAlign: 'left',
              border: '1px solid var(--border-color)'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'var(--bg-tertiary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border-color)'
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', margin: 0 }}>{f.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: '1.5', margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '40px',
        maxWidth: '800px',
        margin: '0 auto',
        width: '100%'
      }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            <HelpCircle size={28} style={{ color: 'var(--accent-primary)' }} />
            Frequently Asked Questions
          </h2>
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Have questions about parsing or custom keys? Find answers below.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {faqs.map((faq, idx) => {
            const isOpen = faqOpen === idx;
            return (
              <div 
                key={idx} 
                className="glass-panel" 
                style={{ 
                  borderRadius: '12px', 
                  border: '1px solid var(--border-color)', 
                  overflow: 'hidden',
                  transition: 'all 0.2s ease'
                }}
              >
                <button
                  id={`faq-toggle-${idx}`}
                  onClick={() => toggleFaq(idx)}
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '20px 24px',
                    cursor: 'pointer',
                    color: 'var(--text-primary)',
                    textAlign: 'left',
                    fontWeight: '600',
                    fontSize: '1rem',
                    gap: '16px'
                  }}
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} /> : <ChevronDown size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />}
                </button>
                {isOpen && (
                  <div style={{ 
                    padding: '0 24px 20px 24px', 
                    fontSize: '0.925rem', 
                    color: 'var(--text-secondary)', 
                    lineHeight: '1.6',
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '16px',
                    animation: 'fadeIn 0.3s ease-out'
                  }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border-color)',
        paddingTop: '40px',
        paddingBottom: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        alignItems: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.875rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '800', fontSize: '1.1rem' }}>
          <div className="grad-bg" style={{ padding: '6px', borderRadius: '6px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText size={16} />
          </div>
          <span className="grad-text">ResumeCraft AI</span>
        </div>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</Link>
          <Link to={user ? "/dashboard" : "/login"} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Dashboard</Link>
          <a href="#features" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Features</a>
          <a href="https://github.com/aditya-sharma-devs/ResumeCraft-AI" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Source Code</a>
        </div>
        <p style={{ margin: 0, fontSize: '0.8rem' }}>&copy; {new Date().getFullYear()} ResumeCraft AI. ATS-Optimized MERN application for modern candidates.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
