import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MessageSquare, X, Send, Settings, Sparkles, AlertCircle, FileText, CheckCircle } from 'lucide-react';
import { API_BASE } from '../config/api';

const ChatBot = ({ resumeData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm your Gemini AI Career Coach. I have loaded your current resume details. Ask me to:\n\n• **Review my resume** for general ATS feedback.\n• **Rewrite my experience** bullet points using the Google X-Y-Z formula.\n• **Suggest skills** to add for a target job.\n• **Grade my resume** for an overall ATS score."
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Custom API Key configuration
  const [showConfig, setShowConfig] = useState(false);
  const [customKey, setCustomKey] = useState(() => {
    return localStorage.getItem('custom_gemini_key') || '';
  });
  
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSaveKey = (e) => {
    e.preventDefault();
    localStorage.setItem('custom_gemini_key', customKey.trim());
    setShowConfig(false);
    alert('Gemini API Key saved locally!');
  };

  const handleSend = async (textToSend) => {
    const promptText = textToSend || input;
    if (!promptText.trim()) return;

    if (!textToSend) setInput('');

    // Append user message
    const userMsg = { role: 'user', content: promptText };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Gemini-API-Key': localStorage.getItem('custom_gemini_key') || ''
        },
        body: JSON.stringify({
          message: promptText,
          history: messages.slice(1), // Exclude welcome message
          resumeContext: resumeData
        })
      });

      const data = await response.json();

      if (!response.ok) {
        const detail = data.error ? ` (Details: ${data.error})` : '';
        throw new Error((data.message || 'Error from chatbot server') + detail);
      }

      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `⚠️ **Error:** ${err.message || 'Unable to connect to AI server. Please make sure your server is running and API Key is configured.'}` 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAction = (action) => {
    let prompt = '';
    if (action === 'audit') {
      prompt = 'Perform a complete ATS review and grade my resume. Tell me what sections are well-written and what sections need improvement.';
    } else if (action === 'xyz') {
      prompt = 'Review the bullet points in my work experience section and rewrite them using the Google X-Y-Z formula: Accomplished [X], as measured by [Y], by doing [Z].';
    } else if (action === 'skills') {
      prompt = 'Based on my target job title and background, suggest 5 highly relevant technical skills I should consider adding to my skills list.';
    } else if (action === 'summary') {
      prompt = 'Write a professional, high-impact 3-sentence summary for my resume based on my current work experience and skills.';
    }
    handleSend(prompt);
  };

  // Convert markdown-style bullet points in chat
  const formatText = (text) => {
    return text.split('\n').map((line, idx) => {
      let formattedLine = line;
      // Bold syntax
      const boldRegex = /\*\*(.*?)\*\*/g;
      formattedLine = formattedLine.replace(boldRegex, '<strong>$1</strong>');
      // Bullet points
      if (formattedLine.startsWith('•') || formattedLine.startsWith('*')) {
        return <div key={idx} style={{ margin: '4px 0 4px 12px', textIndent: '-12px', paddingLeft: '12px' }} dangerouslySetInnerHTML={{ __html: formattedLine }} />;
      }
      return <p key={idx} style={{ marginBottom: '8px' }} dangerouslySetInnerHTML={{ __html: formattedLine }} />;
    });
  };

  return createPortal(
    <div className="chatbot-container no-print" style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 1000
    }}>
      {/* Chat bubble button */}
      {!isOpen && (
        <button
          id="chat-bubble-open-btn"
          onClick={() => setIsOpen(true)}
          className="btn btn-primary"
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(99, 102, 241, 0.4)',
            padding: 0
          }}
        >
          <MessageSquare size={24} />
        </button>
      )}

      {/* Chat window panel */}
      {isOpen && (
        <div className="glass-panel" style={{
          width: '380px',
          height: '520px',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--card-shadow)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          animation: 'slideUp 0.3s ease-out'
        }}>
          {/* Header */}
          <div className="grad-bg" style={{
            padding: '16px 20px',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={18} />
              <span style={{ fontWeight: '700', fontSize: '1rem' }}>Resume Gemini Coach</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button 
                id="chatbot-settings-toggle"
                onClick={() => setShowConfig(!showConfig)}
                style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex' }}
                title="Configure API Key"
              >
                <Settings size={18} />
              </button>
              <button 
                id="chatbot-close-btn"
                onClick={() => setIsOpen(false)}
                style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex' }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Settings overlay */}
          {showConfig && (
            <div style={{
              background: 'var(--bg-secondary)',
              borderBottom: '1px solid var(--border-color)',
              padding: '16px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              fontSize: '0.85rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'start', gap: '8px', color: 'var(--text-secondary)' }}>
                <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--accent-primary)' }} />
                <span>Optionally provide your own Gemini API key. If left blank, it will use the project's default key.</span>
              </div>
              <form onSubmit={handleSaveKey} style={{ display: 'flex', gap: '8px' }}>
                <input
                  id="gemini-key-input"
                  type="password"
                  placeholder="AIzaSy..."
                  value={customKey}
                  onChange={(e) => setCustomKey(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: '4px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-primary)',
                    fontSize: '0.8rem'
                  }}
                />
                <button id="save-gemini-key-btn" type="submit" className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Save</button>
              </form>
            </div>
          )}

          {/* Messages container */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            background: 'var(--bg-primary)'
          }}>
            {messages.map((msg, i) => (
              <div 
                key={i} 
                style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  padding: '12px 16px',
                  borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  background: msg.role === 'user' ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                  color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                  fontSize: '0.875rem',
                  lineHeight: '1.4',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                  border: msg.role === 'user' ? 'none' : '1px solid var(--border-color)'
                }}
              >
                {formatText(msg.content)}
              </div>
            ))}
            {loading && (
              <div style={{
                alignSelf: 'flex-start',
                padding: '12px 16px',
                borderRadius: '16px 16px 16px 4px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                gap: '4px',
                alignItems: 'center'
              }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', animation: 'bounce 1.4s infinite ease-in-out both' }}></div>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', animation: 'bounce 1.4s infinite ease-in-out both 0.2s' }}></div>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', animation: 'bounce 1.4s infinite ease-in-out both 0.4s' }}></div>
                <style>{`
                  @keyframes bounce {
                    0%, 80%, 100% { transform: scale(0); }
                    40% { transform: scale(1); }
                  }
                `}</style>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Actions Panel */}
          <div style={{
            display: 'flex',
            gap: '6px',
            padding: '8px 12px',
            overflowX: 'auto',
            background: 'var(--bg-tertiary)',
            borderTop: '1px solid var(--border-color)',
            whiteSpace: 'nowrap'
          }}>
            <button id="quick-action-audit" onClick={() => handleQuickAction('audit')} className="btn btn-secondary" style={{ padding: '6px 10px', borderRadius: '20px', fontSize: '0.75rem', flexShrink: 0 }}>📊 Grade ATS Score</button>
            <button id="quick-action-xyz" onClick={() => handleQuickAction('xyz')} className="btn btn-secondary" style={{ padding: '6px 10px', borderRadius: '20px', fontSize: '0.75rem', flexShrink: 0 }}>⚡ X-Y-Z Rewrite</button>
            <button id="quick-action-skills" onClick={() => handleQuickAction('skills')} className="btn btn-secondary" style={{ padding: '6px 10px', borderRadius: '20px', fontSize: '0.75rem', flexShrink: 0 }}>💡 Suggest Skills</button>
            <button id="quick-action-summary" onClick={() => handleQuickAction('summary')} className="btn btn-secondary" style={{ padding: '6px 10px', borderRadius: '20px', fontSize: '0.75rem', flexShrink: 0 }}>📝 Generate Summary</button>
          </div>

          {/* Chat input form */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            style={{
              padding: '12px 16px',
              background: 'var(--bg-secondary)',
              borderTop: '1px solid var(--border-color)',
              display: 'flex',
              gap: '8px'
            }}
          >
            <input
              id="chat-message-input"
              type="text"
              placeholder="Ask anything about resume..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '24px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-primary)',
                outline: 'none',
                fontSize: '0.9rem'
              }}
              disabled={loading}
            />
            <button
              id="chat-send-btn"
              type="submit"
              className="btn btn-primary"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0
              }}
              disabled={loading || !input.trim()}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>,
    document.body
  );
};

export default ChatBot;
