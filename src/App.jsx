import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, Route, Routes, useParams, useNavigate } from 'react-router-dom';
import { disorders, tests, quiz } from './data/cardiovascularData';

const note = 'This educational content is for awareness only and does not replace professional medical advice.';

const images = {
  hero: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&q=80',
  hypertension: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
  cad: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=800&q=80',
  'heart-attack': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
  'heart-failure': 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80',
  arrhythmia: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=800&q=80',
  stroke: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80',
  smoking: 'https://images.unsplash.com/photo-1524980529392-6a04e962d59f?auto=format&fit=crop&w=800&q=80',
  obesity: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80',
  exercise: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=80',
  diet: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
  diabetes: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
  medicines: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
  procedures: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
  monitoring: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=800&q=80',
  quiz: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=900&q=80',
  ai: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80',
  about: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
  explorer: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80'
};

function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const navItems = [
    ['/', 'Home'],
    ['/symptom-explorer', 'Symptom Explorer'],
    ['/risk-factors', 'Risk Factors'],
    ['/treatment', 'Treatment'],
    ['/quiz', 'Quiz'],
    ['/ai', 'AI Assistant'],
    ['/about', 'About Project']
  ];

  return (
    <header role="banner">
      <Link className="brand" to="/" aria-label="SymDiaThe Web Home">
        ♥ SYMDIATHE <small>WEB</small>
      </Link>

      <div className="header-actions">
        <button 
          className="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>

        <button 
          className="menu" 
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>
      </div>

      <nav className={open ? 'open' : ''} role="navigation" aria-label="Main Navigation">
        {navItems.map(([path, label]) => (
          <NavLink 
            end={path === '/'} 
            to={path} 
            key={path}
            onClick={() => setOpen(false)}
          >
            {label}
          </NavLink>
        ))}

        <button 
          className="theme-toggle-btn nav-theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </nav>
    </header>
  );
}

const Pic = ({ src, alt, className = "medical-img" }) => (
  <img className={className} src={src} alt={alt || "Medical educational graphic"} />
);

function Page({ title, text, children }) {
  return (
    <>
      <section className="simple-title">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </section>
      {children}
    </>
  );
}

/* ---------------- HOME ---------------- */
function Home() {
  const cardImages = [
    images.hypertension,
    images.cad,
    images['heart-attack'],
    images['heart-failure'],
    images.arrhythmia,
    images.stroke
  ];

  return (
    <>
      <section className="simple-hero">
        <div>
          <p className="eyebrow">CARDIOVASCULAR HEALTH & AWARENESS</p>
          <h1>Understanding<br /><em>Cardiovascular Health</em></h1>
          <p>Learn about common heart and blood vessel disorders, explore symptoms interactively, take educational quizzes, and ask our AI assistant health questions.</p>
          <div className="actions">
            <Link className="button" to="/symptom-explorer">Try Symptom Explorer</Link>
            <Link className="button secondary" to="/risk-factors">Explore Risk Factors</Link>
          </div>
        </div>
        <Pic src={images.hero} alt="Diagram illustrating the human heart and vascular system" />
      </section>

      <section aria-labelledby="conditions-heading">
        <div className="section-head">
          <h2 id="conditions-heading">Cardiovascular Conditions</h2>
          <span className="lead-sm">Click any condition to explore comprehensive clinical details</span>
        </div>
        <div className="visual-grid">
          {disorders.map((d, i) => (
            <article className="visual-card" key={d.id}>
              <Pic src={cardImages[i] || images.hero} alt={`${d.name} representation`} />
              <div>
                <span className="tag">{d.area}</span>
                <h3>{d.name}</h3>
                <p>{d.summary}</p>
                <Link className="text-link" to={`/disorders/${d.id}`} aria-label={`Learn more about ${d.name}`}>
                  Learn More →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside className="disclaimer" role="note">
        <strong>Medical Disclaimer:</strong> {note}
      </aside>
    </>
  );
}

/* ---------------- 1. DISEASE DETAIL PAGES ---------------- */
function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const d = disorders.find(x => x.id === id);

  if (!d) {
    return (
      <Page title="Condition Not Found" text="The requested condition could not be located.">
        <button className="button" onClick={() => navigate('/')}>Return to Home</button>
      </Page>
    );
  }

  return (
    <article className="detail-page" aria-labelledby="disorder-title">
      <nav aria-label="Breadcrumb navigation" style={{ marginBottom: '20px' }}>
        <button 
          className="back-btn" 
          onClick={() => navigate(-1)}
          aria-label="Back to previous page"
        >
          ← Back to Conditions
        </button>
      </nav>

      <header className="detail-header">
        <span className="tag-badge">{d.area}</span>
        <h1 id="disorder-title">{d.name}</h1>
        <p className="detail-lead">{d.summary}</p>
      </header>

      <div className="detail-hero-layout">
        <Pic src={images[d.id] || images.hero} alt={`Detailed graphic for ${d.name}`} className="detail-img" />
        
        <div className="overview-card">
          <h2>Overview & What is it?</h2>
          <p>{d.overview}</p>
        </div>
      </div>

      <div className="detail-sections-grid">
        <section className="detail-card symptoms-card" aria-labelledby="symptoms-heading">
          <h3 id="symptoms-heading">
            <span className="icon">🩺</span> Common Symptoms
          </h3>
          <ul className="badge-list">
            {d.symptoms.map((s, idx) => (
              <li key={idx} className="symptom-badge">{s}</li>
            ))}
          </ul>
        </section>

        <section className="detail-card risk-card" aria-labelledby="risks-heading">
          <h3 id="risks-heading">
            <span className="icon">⚡</span> Key Risk Factors
          </h3>
          <ul>
            {d.risks.map((r, idx) => (
              <li key={idx}>{r}</li>
            ))}
          </ul>
        </section>

        <section className="detail-card" aria-labelledby="causes-heading">
          <h3 id="causes-heading">
            <span className="icon">🔬</span> Underlying Causes
          </h3>
          <p>{d.causes}</p>
        </section>

        <section className="detail-card" aria-labelledby="diagnosis-heading">
          <h3 id="diagnosis-heading">
            <span className="icon">📊</span> Diagnosis & Testing
          </h3>
          <p>{d.diagnosis}</p>
        </section>

        <section className="detail-card" aria-labelledby="treatment-heading">
          <h3 id="treatment-heading">
            <span className="icon">💊</span> Treatment Approaches
          </h3>
          <p>{d.treatment}</p>
        </section>

        <section className="detail-card" aria-labelledby="prevention-heading">
          <h3 id="prevention-heading">
            <span className="icon">🛡️</span> Prevention Strategies
          </h3>
          <p>{d.prevention}</p>
        </section>

        <section className="detail-card" aria-labelledby="management-heading">
          <h3 id="management-heading">
            <span className="icon">🫀</span> Management & Lifestyle
          </h3>
          <p>{d.management}</p>
        </section>

        <section className="detail-card emergency-card" aria-labelledby="emergency-heading">
          <h3 id="emergency-heading">
            <span className="icon">🚨</span> When to Seek Immediate Medical Help
          </h3>
          <p>{d.whenToSeekHelp}</p>
        </section>
      </div>

      <aside className="disclaimer" style={{ marginTop: '40px' }} role="note">
        <strong>Educational Disclaimer:</strong> This information is for educational awareness only and is not a substitute for professional medical advice, diagnosis, or treatment.
      </aside>
    </article>
  );
}

/* ---------------- 2. SYMPTOM EXPLORER ---------------- */
function SymptomExplorer() {
  const allSymptoms = Array.from(
    new Set(disorders.flatMap(d => d.symptoms))
  ).sort();

  const [selectedSymptoms, setSelectedSymptoms] = useState([]);

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const clearAll = () => setSelectedSymptoms([]);

  const matchedDisorders = disorders.map(d => {
    const matches = d.symptoms.filter(s => selectedSymptoms.includes(s));
    const matchCount = matches.length;
    const matchPercentage = selectedSymptoms.length > 0 
      ? Math.round((matchCount / selectedSymptoms.length) * 100)
      : 0;
    return { ...d, matchCount, matches, matchPercentage };
  }).filter(d => d.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount);

  return (
    <Page 
      title="Interactive Symptom Explorer" 
      text="Select the symptoms you wish to explore to learn about associated cardiovascular conditions."
    >
      <div className="warning-banner" role="alert">
        <span className="warning-icon">⚠️</span>
        <div>
          <strong>Medical Safety Notice:</strong> This tool is for educational awareness only and cannot diagnose a medical condition. If you are experiencing chest pain, pressure, severe shortness of breath, or sudden weakness, seek emergency medical care immediately.
        </div>
      </div>

      <section aria-labelledby="select-symptoms-title" className="symptom-selector-container">
        <div className="selector-header">
          <h2 id="select-symptoms-title">Select Symptoms ({selectedSymptoms.length} selected)</h2>
          {selectedSymptoms.length > 0 && (
            <button 
              className="button secondary sm" 
              onClick={clearAll}
              aria-label="Clear all selected symptoms"
            >
              Clear All
            </button>
          )}
        </div>

        <div className="chip-grid" role="group" aria-label="Selectable symptoms">
          {allSymptoms.map(symptom => {
            const isSelected = selectedSymptoms.includes(symptom);
            return (
              <button
                key={symptom}
                type="button"
                className={`symptom-chip ${isSelected ? 'active' : ''}`}
                onClick={() => toggleSymptom(symptom)}
                aria-pressed={isSelected}
                aria-label={`Symptom: ${symptom}`}
              >
                <span className="checkbox-indicator">{isSelected ? '✓' : '+'}</span>
                {symptom}
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="results-title" className="results-section">
        <h2 id="results-title">Educational Analysis Results</h2>

        {selectedSymptoms.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🩺</span>
            <h3>No Symptoms Selected</h3>
            <p>Please select one or more symptoms above to view associated cardiovascular conditions and medical information.</p>
          </div>
        ) : matchedDisorders.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🔍</span>
            <h3>No Direct Associations Found</h3>
            <p>None of the common cardiovascular conditions in our database directly map to this specific symptom combination. Consult a qualified clinician for personalized advice.</p>
          </div>
        ) : (
          <div className="matched-grid" aria-live="polite">
            <p className="results-intro">
              Conditions commonly associated with your selected symptom{selectedSymptoms.length > 1 ? 's' : ''}:
            </p>
            {matchedDisorders.map(d => (
              <article key={d.id} className="matched-card">
                <div className="matched-header">
                  <div>
                    <span className="tag">{d.area}</span>
                    <h3>{d.name}</h3>
                  </div>
                  <span className="match-badge">
                    {d.matchCount} matching symptom{d.matchCount > 1 ? 's' : ''}
                  </span>
                </div>

                <p className="matched-summary">{d.summary}</p>

                <div className="matched-symptoms-list">
                  <strong>Matching Symptoms:</strong>
                  <div className="chips-inline">
                    {d.matches.map(m => (
                      <span key={m} className="matched-tag">{m}</span>
                    ))}
                  </div>
                </div>

                <p className="explanation-text">
                  <em>Educational Context:</em> In clinical settings, {d.name} can present with symptoms such as {d.symptoms.join(', ')}.
                </p>

                <Link className="text-link" to={`/disorders/${d.id}`}>
                  Read Complete Disease Detail Page →
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      <aside className="disclaimer" style={{ marginTop: '40px' }} role="note">
        This is an educational symptom-matching tool, not a diagnostic tool. These symptoms may be associated with various health factors. Always consult a licensed healthcare professional for medical diagnosis and treatment.
      </aside>
    </Page>
  );
}

/* ---------------- 3. IMPROVE AI ASSISTANT ---------------- */
function AI() {
  const [messages, setMessages] = useState([
    { by: 'ai', text: 'Hello! I am the SymDiaThe AI Assistant. Ask me any general cardiovascular health or educational question below.' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const quickQuestions = [
    "What is hypertension?",
    "What are heart attack warning signs?",
    "How can cardiovascular disease be prevented?",
    "What is an ECG?",
    "What is the difference between heart attack and heart failure?",
    "What are common cardiovascular risk factors?"
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function sendMessage(textToSend) {
    const message = (textToSend || inputVal).trim();
    if (!message || loading) return;

    setMessages(prev => [...prev, { by: 'user', text: message }]);
    setInputVal('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      }).catch(() => {
        return fetch('http://127.0.0.1:3001/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message })
        });
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.reply || 'The AI service is currently unavailable.');
      
      setMessages(prev => [...prev, { by: 'ai', text: data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        by: 'ai', 
        text: error.message || 'Unable to contact the AI service. Please ensure the server is running.' 
      }]);
    } finally {
      setLoading(false);
    }
  }

  const handleQuickQuestion = (questionText) => {
    setInputVal(questionText);
    sendMessage(questionText);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([{ by: 'ai', text: 'Conversation cleared. How can I help you with cardiovascular education today?' }]);
  };

  return (
    <Page title="SymDiaThe AI Assistant" text="Interactive cardiovascular health educational chat powered by AI security guardrails.">
      <section aria-labelledby="quick-questions-title" className="quick-questions-container">
        <h2 id="quick-questions-title" className="quick-title">Click a Quick Question to Ask:</h2>
        <div className="quick-chips" role="group" aria-label="Suggested questions">
          {quickQuestions.map((q, idx) => (
            <button 
              key={idx} 
              type="button" 
              className="quick-chip" 
              onClick={() => handleQuickQuestion(q)}
              disabled={loading}
              aria-label={`Ask question: ${q}`}
            >
              💡 {q}
            </button>
          ))}
        </div>
      </section>

      <div className="ai-layout">
        <Pic src={images.ai} alt="AI Health Assistant avatar illustration" className="ai-graphic" />
        
        <div className="chat-container">
          <div className="chat-header-bar">
            <span>Cardiovascular Health Chat</span>
            {messages.length > 1 && (
              <button className="text-btn" onClick={clearChat} aria-label="Clear chat history">
                Clear Chat
              </button>
            )}
          </div>

          <div className="chat" aria-live="polite" role="log" aria-label="Chat messages log">
            {messages.map((msg, i) => (
              <div key={i} className={`message-wrapper ${msg.by}`}>
                <div className={`message ${msg.by}`}>
                  <span className="msg-author">{msg.by === 'user' ? 'You' : 'SymDiaThe AI'}</span>
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="message-wrapper ai">
                <div className="message ai thinking">
                  <span className="msg-author">SymDiaThe AI</span>
                  <p>Thinking and evaluating medical safety guardrails...</p>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form className="chat-form" onSubmit={(e) => { e.preventDefault(); sendMessage(); }}>
            <label htmlFor="ai-chat-input" className="sr-only">Type your health question</label>
            <textarea
              id="ai-chat-input"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question (Press Enter to send, Shift + Enter for new line)..."
              disabled={loading}
              rows={2}
            />
            <button className="button" disabled={loading || !inputVal.trim()} type="submit">
              {loading ? 'Sending...' : 'Send'}
            </button>
          </form>
        </div>
      </div>

      <aside className="disclaimer" style={{ marginTop: '24px' }} role="note">
        AI responses are for educational purposes and should not replace advice from a qualified healthcare professional.
      </aside>
    </Page>
  );
}

/* ---------------- 4. IMPROVE QUIZ ---------------- */
function Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQ = quiz[currentIdx];
  const totalQuestions = quiz.length;

  const handleSelectOption = (optionIndex) => {
    setUserAnswers({ ...userAnswers, [currentIdx]: optionIndex });
  };

  const calculateScore = () => {
    return quiz.reduce((score, q, idx) => {
      return score + (userAnswers[idx] === q[2] ? 1 : 0);
    }, 0);
  };

  const restartQuiz = () => {
    setCurrentIdx(0);
    setUserAnswers({});
    setIsCompleted(false);
  };

  if (isCompleted) {
    const score = calculateScore();
    const percentage = Math.round((score / totalQuestions) * 100);

    let feedbackMessage = "";
    let feedbackTierClass = "";

    if (score >= 9) {
      feedbackMessage = "Excellent! You have a strong understanding of cardiovascular health.";
      feedbackTierClass = "tier-excellent";
    } else if (score >= 7) {
      feedbackMessage = "Good job! You have a good understanding, with a few areas to review.";
      feedbackTierClass = "tier-good";
    } else if (score >= 5) {
      feedbackMessage = "Good start! Review the learning sections and try again.";
      feedbackTierClass = "tier-average";
    } else {
      feedbackMessage = "Keep learning! Review the topics and take the quiz again.";
      feedbackTierClass = "tier-needs-improvement";
    }

    return (
      <Page title="Quiz Results & Performance Summary" text="Review your score and answer explanations below.">
        <div className="quiz-result-card" role="region" aria-label="Quiz completion results">
          <div className={`score-badge ${feedbackTierClass}`}>
            <span className="score-num">{score} / {totalQuestions}</span>
            <span className="score-pct">{percentage}% Correct</span>
          </div>

          <p className="feedback-text">{feedbackMessage}</p>

          <button className="button lg" onClick={restartQuiz} aria-label="Restart Quiz">
            Try Again / Restart Quiz
          </button>

          <div className="answer-review-section">
            <h2>Detailed Question Breakdown</h2>
            {quiz.map((q, idx) => {
              const selectedOpt = userAnswers[idx];
              const correctOpt = q[2];
              const isCorrect = selectedOpt === correctOpt;

              return (
                <div key={idx} className={`review-card ${isCorrect ? 'correct' : 'incorrect'}`}>
                  <div className="review-header">
                    <span className="q-num">Q{idx + 1}.</span>
                    <h3>{q[0]}</h3>
                    <span className={`status-tag ${isCorrect ? 'pass' : 'fail'}`}>
                      {isCorrect ? '✓ Correct' : '✕ Incorrect'}
                    </span>
                  </div>

                  <p className="your-answer">
                    <strong>Your Choice:</strong> {selectedOpt !== undefined ? q[1][selectedOpt] : 'Not answered'}
                  </p>
                  {!isCorrect && (
                    <p className="correct-answer">
                      <strong>Correct Answer:</strong> {q[1][correctOpt]}
                    </p>
                  )}
                  {q[3] && (
                    <p className="explanation">
                      💡 <em>Explanation:</em> {q[3]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Page>
    );
  }

  const progressPct = Math.round(((currentIdx + 1) / totalQuestions) * 100);

  return (
    <Page title="Interactive Heart Health Quiz" text="Test your cardiovascular health knowledge with this 10-question assessment.">
      <div className="quiz-container">
        <div className="quiz-progress-bar-container" aria-label={`Progress: Question ${currentIdx + 1} of ${totalQuestions}`}>
          <div className="quiz-progress-info">
            <span className="q-step">Question {currentIdx + 1} of {totalQuestions}</span>
            <span className="q-pct">{progressPct}%</span>
          </div>
          <div className="progress-track" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="quiz-card">
          <h2 className="quiz-question">{currentQ[0]}</h2>

          <div className="quiz-options" role="radiogroup" aria-label={`Question ${currentIdx + 1} options`}>
            {currentQ[1].map((optionText, optIdx) => {
              const isChecked = userAnswers[currentIdx] === optIdx;
              return (
                <label 
                  key={optIdx} 
                  className={`quiz-option-label ${isChecked ? 'picked' : ''}`}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectOption(optIdx);
                    }
                  }}
                >
                  <input
                    type="radio"
                    name={`quiz-q-${currentIdx}`}
                    checked={isChecked}
                    onChange={() => handleSelectOption(optIdx)}
                  />
                  <span>{optionText}</span>
                </label>
              );
            })}
          </div>

          <div className="quiz-controls">
            {currentIdx > 0 && (
              <button 
                className="button secondary" 
                onClick={() => setCurrentIdx(currentIdx - 1)}
                aria-label="Previous question"
              >
                Previous
              </button>
            )}

            <button 
              className="button"
              disabled={userAnswers[currentIdx] === undefined}
              onClick={() => {
                if (currentIdx < totalQuestions - 1) {
                  setCurrentIdx(currentIdx + 1);
                } else {
                  setIsCompleted(true);
                }
              }}
              aria-label={currentIdx < totalQuestions - 1 ? "Next question" : "Submit Quiz"}
            >
              {currentIdx < totalQuestions - 1 ? 'Next Question →' : 'Submit & View Score'}
            </button>
          </div>
        </div>
      </div>
    </Page>
  );
}

/* ---------------- RISK FACTORS ---------------- */
function Risk() {
  const riskList = [
    ['High Blood Pressure', images.hypertension, 'Consistently elevated blood pressure damages arterial walls over time.'],
    ['Cigarette Smoking', images.smoking, 'Tobacco toxins accelerate arterial plaque formation and constrict blood vessels.'],
    ['Obesity & Overweight', images.obesity, 'Carrying excessive weight increases workload on the heart and blood pressure.'],
    ['Physical Inactivity', images.exercise, 'Sedentary lifestyles contribute to high cholesterol, obesity, and hypertension.'],
    ['Unhealthy Diet', images.diet, 'Diets high in saturated fats and sodium promote atherosclerosis and elevated BP.'],
    ['Diabetes Mellitus', images.diabetes, 'High blood glucose damages vascular walls and coronary circulation.']
  ];

  return (
    <Page title="Cardiovascular Risk Factors" text="Understand the primary modifiable and non-modifiable factors influencing heart health.">
      <div className="visual-grid">
        {riskList.map(([title, image, desc]) => (
          <article className="visual-card risk" key={title}>
            <Pic src={image} alt={title} />
            <div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <b>Tip: Discuss personalized risk reduction with your physician.</b>
            </div>
          </article>
        ))}
      </div>
    </Page>
  );
}

/* ---------------- TREATMENT ---------------- */
function Treatment() {
  const treatmentList = [
    ['Lifestyle Changes', images.exercise, 'Nutritious diet, regular physical exercise, weight management, and tobacco cessation.'],
    ['Medications', images.medicines, 'Clinicians prescribe targeted drugs like anti-hypertensives, statins, and antiplatelet agents.'],
    ['Medical Procedures', images.procedures, 'Advanced interventions including angioplasty, stenting, pacemakers, or bypass surgery.'],
    ['Regular Monitoring', images.monitoring, 'Routine blood pressure checks, cholesterol screening, and cardiology consultations.']
  ];

  return (
    <Page title="Treatment & Prevention Overview" text="Educational overview of how healthcare teams manage cardiovascular conditions.">
      <div className="visual-grid">
        {treatmentList.map(([title, image, desc]) => (
          <article className="visual-card" key={title}>
            <Pic src={image} alt={title} />
            <div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          </article>
        ))}
      </div>
      <aside className="disclaimer" style={{ marginTop: '30px' }} role="note">
        {note}
      </aside>
    </Page>
  );
}

/* ---------------- 6. NEW ABOUT / PROJECT PAGE ---------------- */
function About() {
  const teamMembers = [
    { name: 'Vinit Rajak', role: 'Lead Developer', avatar: '/assets/team/vinit.jpg' },
    { name: 'Ranjan Kumar', role: 'Project Contributor', avatar: '/assets/team/ranjan.jpg' },
    { name: 'Anish Kushwaha', role: 'Project Contributor', avatar: '/assets/team/anish.jpg' }
  ];

  return (
    <div className="about-page">
      <header className="about-hero-header">
        <span className="eyebrow">PLATFORM & PROJECT INFORMATION</span>
        <h1 className="about-hero-title">About <em>SymDiaThe</em></h1>
        <p className="about-hero-subtitle">
          An interactive cardiovascular disease health awareness and educational platform empowering users with accessible clinical knowledge.
        </p>
      </header>

      <div className="about-hero">
        <Pic src={images.about} alt="SymDiaThe web platform team banner" className="about-banner-img" />
        <div className="about-intro-card">
          <h2>Project Overview</h2>
          <p>
            <strong>SymDiaThe</strong> is an interactive web-based cardiovascular health education platform designed to empower individuals with clear, accessible, and medical-safety-compliant knowledge about heart disease, symptoms, risk factors, and preventative care.
          </p>
        </div>
      </div>

      <div className="about-sections">
        {/* Project Team & Developer Information */}
        <section className="about-card team-section-card" aria-labelledby="team-heading">
          <h3 id="team-heading"><span className="icon">👥</span> Project Team</h3>
          <p className="team-intro">
            <strong>Project:</strong> SymDiaThe &nbsp;|&nbsp; <strong>Domain:</strong> Cardiovascular Health Awareness
          </p>
          <div className="team-grid">
            {teamMembers.map((member, idx) => (
              <article key={idx} className="team-member-card">
                <div className="photo-wrapper">
                  <img 
                    src={member.avatar} 
                    alt={`${member.name} profile photo`} 
                    className="member-photo"
                  />
                </div>
                <h4>{member.name}</h4>
                <span className="member-role">{member.role}</span>
              </article>
            ))}
          </div>
        </section>

        {/* Problem Statement & Objective */}
        <div className="about-grid two">
          <article className="about-card">
            <h3><span className="icon">🎯</span> Problem Statement</h3>
            <p>
              Cardiovascular diseases (CVDs) are the leading cause of global mortality. Public awareness regarding early warning signs, modifiable risk factors, and emergency responses remains insufficient. Many online resources either present overly complex clinical jargon or unverified diagnostic claims.
            </p>
          </article>

          <article className="about-card">
            <h3><span className="icon">🚀</span> Project Objective</h3>
            <p>
              To build a responsive, user-friendly educational portal featuring interactive symptom exploration, structured condition profiles, an AI-guided assistant, and knowledge evaluation quizzes—all adhering strictly to medical safety guardrails.
            </p>
          </article>
        </div>

        {/* Main Features */}
        <section className="about-card feature-list-card">
          <h3><span className="icon">✨</span> Core Application Features</h3>
          <div className="about-grid two">
            <div>
              <h4>1. Symptom Explorer</h4>
              <p>Interactive multi-select symptom tool providing educational condition association without making invalid diagnostic claims.</p>
              
              <h4>2. Disease Information Hub</h4>
              <p>Comprehensive detail pages outlining overview, causes, symptoms, risk factors, diagnosis, treatments, and emergency warning signs.</p>
            </div>

            <div>
              <h4>3. AI Assistant</h4>
              <p>Natural language chat interface with quick questions powered by an Express backend enforcing strict medical disclaimers.</p>

              <h4>4. Interactive Knowledge Quiz</h4>
              <p>10-question evaluation tool with real-time scoring, percentage progress, tiered feedback, and full question breakdown.</p>
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="about-card tech-stack-card">
          <h3><span className="icon">💻</span> Technology Stack</h3>
          <div className="tech-badges">
            <span className="tech-badge">React 18</span>
            <span className="tech-badge">Vite 6</span>
            <span className="tech-badge">React Router DOM 6</span>
            <span className="tech-badge">Express.js (Node Backend)</span>
            <span className="tech-badge">Vanilla CSS3 (Custom Design System)</span>
            <span className="tech-badge">REST API Architecture</span>
          </div>
          <p className="tech-note">
            Built using modern, lightweight web frameworks without unnecessary bloated dependencies. Fully responsive across desktop, tablet, and mobile devices.
          </p>
        </section>

        {/* How AI is Used & Safety */}
        <section className="about-card ai-safety-card">
          <h3><span className="icon">🤖</span> AI Implementation & Medical Safety</h3>
          <p>
            The SymDiaThe AI Assistant utilizes a secure server-side proxy route (`/api/chat`). Sensitive API keys are strictly contained in environment variables (`.env`) and never exposed to the client.
          </p>
          <ul>
            <li><strong>Guardrails:</strong> Rejects attempts to perform medical diagnosis or dosage prescription.</li>
            <li><strong>Safety Disclaimer:</strong> Appends standardized medical disclaimers to every response.</li>
          </ul>
        </section>

        {/* Medical Safety Disclaimer */}
        <aside className="disclaimer warning-style" role="note">
          <h3>⚠️ Medical Disclaimer</h3>
          <p>
            SymDiaThe is intended strictly for educational awareness and academic presentation purposes. It is NOT a diagnostic tool and does NOT replace professional medical advice, clinical diagnosis, or prescribed treatment plans.
          </p>
        </aside>

        {/* Future Scope */}
        <section className="about-card future-scope-card">
          <h3><span className="icon">🔮</span> Future Scope & Roadmap</h3>
          <ul className="bullet-grid">
            <li>Integration of additional cardiovascular conditions and congenital heart disorders.</li>
            <li>Multilingual support (Spanish, French, Hindi) for global accessibility.</li>
            <li>Interactive 3D anatomical heart visualization.</li>
            <li>Integration with verified clinical trial repositories and emergency hospital locators.</li>
            <li>Enhanced WCAG AAA accessibility support.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

/* ---------------- APP ROUTER & LAYOUT ---------------- */
export default function App() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/symptom-explorer" element={<SymptomExplorer />} />
          <Route path="/risk-factors" element={<Risk />} />
          <Route path="/treatment" element={<Treatment />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/ai" element={<AI />} />
          <Route path="/disorders/:id" element={<Details />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <footer role="contentinfo">
        <div className="brand" style={{ marginBottom: '12px' }}>
          ♥ SYMDIATHE <small>WEB</small>
        </div>
        <p>Empowering cardiovascular awareness through clean, safe, and accessible web education.</p>
        <div className="footer-links">
          <Link to="/">Home</Link> • <Link to="/symptom-explorer">Symptom Explorer</Link> • <Link to="/quiz">Quiz</Link> • <Link to="/ai">AI Assistant</Link> • <Link to="/about">About Project</Link>
        </div>
        <div className="footer-credit">
          © 2026 SymDiaThe | Developed by Vinit Rajak
        </div>
        <div className="disclaimer">
          {note}
        </div>
      </footer>
    </>
  );
}
