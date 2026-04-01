import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate
} from 'react-router-dom';
import {
  Hand,
  Camera,
  Users,
  GraduationCap,
  PlayCircle,
  Calendar,
  Bell,
  ChevronRight,
  Cpu,
  Lightbulb,
  CheckCircle2,
  Menu,
  X,
  Github
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LearnSignsView from './LearnSignsView';
import AlphabetDetailView from './AlphabetDetailView';
import NumbersDetailView from './NumbersDetailView';
import DailyWordsView from './DailyWordsView';
import BasicConversationView from './BasicConversationView';
import PracticalDailyWordsView from './PracticalDailyWordsView';
import EmergencyWordsView from './EmergencyWordsView';
import LoginView from './LoginView';
import CreateAccountView from './CreateAccountView';
import ForgotPasswordView from './ForgotPasswordView';
import AIScannerView from './AIScannerView';
import ProfileView from './ProfileView';
import PersonalInfoView from './PersonalInfoView';
import LanguageSettingsView from './LanguageSettingsView';
import AccessibilitySettingsView from './AccessibilitySettingsView';
import TranslationHistoryView from './TranslationHistoryView';
import SupportView from './SupportView';
import CommunitySupportView from './CommunitySupportView';
import AdvancedAIView from './AdvancedAIView';

import { getSession } from './api';
import { UserProvider, useUser } from './UserContext';


const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useUser();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={isScrolled ? 'scrolled' : ''}>
      <div className="container nav-content">
        <Link to="/" className="logo">
          <Hand size={28} className="gradient-text-icon" />
          SignBridge <span>AI</span>
        </Link>

        <div className="nav-links desktop-only">
          <Link to="/advanced-ai">Features</Link>
          <Link to="/#community">Community</Link>
          <Link to="/learn" className="btn btn-secondary nav-btn">Learn Signs</Link>

          {user ? (
            <Link to="/profile" className="btn btn-login nav-btn">
              {user.full_name.split(' ')[0]}'s Profile
            </Link>
          ) : (
            <Link to="/login" className="btn btn-login nav-btn">Login</Link>
          )}

        </div>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Link to="/advanced-ai" onClick={() => setMobileMenuOpen(false)}>Features</Link>
            <Link to="/#community" onClick={() => setMobileMenuOpen(false)}>Community</Link>
            <Link to="/learn" onClick={() => setMobileMenuOpen(false)}>Learn Signs</Link>

            {user ? (
              <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>{user.full_name}'s Profile</Link>
            ) : (
              <Link to="/login" className="btn btn-login" style={{ width: '100%' }} onClick={() => setMobileMenuOpen(false)}>Login</Link>
            )}

          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const demoVideos = [
  {
    id: 'demo-1',
    title: 'ASL Alphabet Detection',
    description: 'Watch our AI detect all 26 ASL hand signs in real-time with 99% accuracy.',
    youtubeId: 'tkMg8g8vVUo',
    tag: 'ASL',
    tagColor: '#6366F1',
    tagBg: '#EEF2FF',
    duration: '3:42',
  },
  {
    id: 'demo-2',
    title: 'ISL Numbers Recognition',
    description: 'See how SignBridge AI recognises Indian Sign Language numbers 0–9 instantly.',
    youtubeId: '94NXAdqX35M',
    tag: 'ISL',
    tagColor: '#EC4899',
    tagBg: '#FCE7F3',
    duration: '2:15',
  },
  {
    id: 'demo-3',
    title: 'Basic ASL Phrases',
    description: 'Master everyday conversational starters and common phrases in ASL.',
    youtubeId: 'v1desDduz5M',
    tag: 'Phrases',
    tagColor: '#22C55E',
    tagBg: '#DCFCE7',
    duration: '5:40',
  },
  {
    id: 'demo-4',
    title: 'Emergency Signs AI Demo',
    description: 'Critical signs like Help, Danger and Fire detected instantly by our AI engine.',
    youtubeId: 'GW-9-SujCqQ',
    tag: 'Emergency',
    tagColor: '#F59E0B',
    tagBg: '#FEF3C7',
    duration: '3:12',
  },
  {
    id: 'demo-5',
    title: 'ASL Daily Greetings',
    description: 'Learn how to sign basic greetings and polite phrases in American Sign Language.',
    youtubeId: 'RlTQEv5I_Y0',
    tag: 'ASL',
    tagColor: '#6366F1',
    tagBg: '#EEF2FF',
    duration: '5:12',
  },
  {
    id: 'demo-6',
    title: 'ISL Alphabet Masterclass',
    description: 'A comprehensive guide to mastering the Indian Sign Language alphabet.',
    youtubeId: 'qcdivQfA41Y',
    tag: 'ISL',
    tagColor: '#EC4899',
    tagBg: '#FCE7F3',
    duration: '4:15',
  },
  {
    id: 'demo-7',
    title: '30 Basic Signs for Beginners',
    description: 'Start your journey with the 30 most common signs used in daily life.',
    youtubeId: 'lMTsarZm9I4',
    tag: 'Learning',
    tagColor: '#22C55E',
    tagBg: '#DCFCE7',
    duration: '11:20',
  },
];

/* ── AI Sign Scanner Modal ── */
const AIScannerModal = ({ onClose }) => {
  const recentVideos = [
    { name: 'hello_fixed.mp4', tag: 'Hello', tagColor: '#22C55E', time: '2 min ago' },
    { name: 'thankyou_3.mp4', tag: 'Thank You', tagColor: '#6366F1', time: '5 min ago' },
    { name: 'bad_10.mp4', tag: 'Bad', tagColor: '#F59E0B', time: '10 min ago' },
    { name: 'fine_4.mp4', tag: 'Fine', tagColor: '#EC4899', time: '15 min ago' },
  ];

  return (
    <AnimatePresence>
      <motion.div
        className="ai-scanner-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          className="ai-scanner-modal"
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 40 }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
        >
          {/* Phone status bar */}
          <div className="ais-statusbar">
            <span className="ais-time">9:26</span>
            <div className="ais-notch" />
            <div className="ais-status-icons">
              <span>···</span>
              <svg width="16" height="12" viewBox="0 0 24 18" fill="currentColor"><path d="M12 3C7.2 3 3 5.6 0 9.5L12 18 24 9.5C21 5.6 16.8 3 12 3z" opacity="0.4" /><path d="M12 7C8.4 7 5.2 8.9 3.1 11.8L12 18l8.9-6.2C18.8 8.9 15.6 7 12 7z" opacity="0.7" /><path d="M12 11c-2 0-3.8 1-5 2.6L12 18l5-4.4c-1.2-1.6-3-2.6-5-2.6z" /></svg>
              <svg width="24" height="12" viewBox="0 0 48 24" fill="currentColor"><rect x="0" y="4" width="40" height="16" rx="4" stroke="currentColor" strokeWidth="2" fill="none" /><rect x="2" y="6" width="30" height="12" rx="2" /><rect x="42" y="8" width="4" height="8" rx="2" /></svg>
            </div>
          </div>

          {/* Header */}
          <div className="ais-header">
            <div>
              <h2 className="ais-title">AI Sign Scanner</h2>
              <p className="ais-subtitle">Analyze pre-recorded sign videos with AI</p>
            </div>
            <div className="ais-ready-badge">
              <span className="ais-dot" />
              Demo Detection Ready
            </div>
            <button className="ais-close-btn" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>

          {/* Scanner Preview Box */}
          <div className="ais-scanner-box">
            <span className="ais-box-label">Scanner Preview</span>
            <button className="ais-expand-btn" aria-label="Expand">⊞</button>
            <div className="ais-preview-area">
              {/* Corner brackets */}
              <div className="ais-corner ais-corner-tl" />
              <div className="ais-corner ais-corner-tr" />
              <div className="ais-corner ais-corner-bl" />
              <div className="ais-corner ais-corner-br" />
              {/* Camera icon */}
              <div className="ais-camera-icon">
                <Camera size={32} color="#94A3B8" />
              </div>
            </div>
            <p className="ais-preview-msg">Select a demo sign video for AI detection</p>
            <p className="ais-preview-files">Supported demo files: hello_fixed, thankyou_3, bad_10, fine_4</p>
          </div>

          {/* Detection Result */}
          <div className="ais-result-box">
            <p className="ais-result-label">Detection Result</p>
            <p className="ais-result-text">No detection yet. Choose a demo video to begin AI analysis.</p>
          </div>

          {/* Buttons */}
          <button className="ais-choose-btn">
            <PlayCircle size={20} style={{ marginRight: 8 }} />
            Choose Demo Video
          </button>
          <button className="ais-try-btn">Try Another Video</button>

          {/* Recent Demo Videos */}
          <div className="ais-recent">
            <p className="ais-recent-title">Recent Demo Videos</p>
            <div className="ais-recent-list">
              {recentVideos.map((v, i) => (
                <div key={i} className="ais-recent-item">
                  <div className="ais-recent-icon">
                    <PlayCircle size={16} color={v.tagColor} />
                  </div>
                  <div className="ais-recent-info">
                    <span className="ais-recent-name">{v.name}</span>
                    <span className="ais-recent-time">{v.time}</span>
                  </div>
                  <span className="ais-recent-tag" style={{ color: v.tagColor }}>{v.tag}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom tab bar */}
          <div className="ais-tabbar">
            <div className="ais-tab">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
              <span>HOME</span>
            </div>
            <div className="ais-tab ais-tab-active">
              <Camera size={20} />
              <span>CAMERA</span>
            </div>
            <div className="ais-tab">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6M9 12h6M9 15h4" /></svg>
              <span>TRANSLATE</span>
            </div>
            <div className="ais-tab">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
              <span>PROFILE</span>
            </div>
          </div>

          {/* Model type footer */}
          <div className="ais-model-bar">
            <span>Model Type</span>
            <span>MediaPipe + ML Classifier</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const DemoModal = ({ onClose }) => {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <AnimatePresence>
      <motion.div
        className="demo-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => { if (e.target === e.currentTarget) { setActiveVideo(null); onClose(); } }}
      >
        <motion.div
          className="demo-modal"
          initial={{ opacity: 0, scale: 0.92, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 40 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        >
          {/* Header */}
          <div className="demo-modal-header">
            <div>
              <span className="demo-modal-eyebrow">See It In Action</span>
              <h2 className="demo-modal-title">SignBridge AI <span className="gradient-text">Demo Videos</span></h2>
              <p className="demo-modal-sub">Watch how our AI breaks communication barriers in real-time.</p>
            </div>
            <button className="demo-close-btn" onClick={onClose} aria-label="Close demo">
              <X size={22} />
            </button>
          </div>

          {/* Active player */}
          {activeVideo && (
            <motion.div
              className="demo-player-wrap"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allowFullScreen
                allow="autoplay; encrypted-media"
                className="demo-iframe"
              />
              <button className="demo-close-player" onClick={() => setActiveVideo(null)}>
                <X size={16} /> Close Player
              </button>
            </motion.div>
          )}

          {/* Video grid */}
          <div className="demo-video-grid">
            {demoVideos.map((video, idx) => (
              <motion.div
                key={video.id}
                className={`demo-video-card ${activeVideo?.id === video.id ? 'active' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.07 }}
                whileHover={{ y: -4 }}
                onClick={() => setActiveVideo(video)}
              >
                <div className="demo-thumb">
                  <img
                    src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                    alt={video.title}
                    className="demo-thumb-img"
                  />
                  <div className="demo-thumb-overlay">
                    <div className="demo-play-btn">
                      <PlayCircle size={40} />
                    </div>
                  </div>
                  <span className="demo-duration">{video.duration}</span>
                </div>
                <div className="demo-card-body">
                  <div className="demo-tag" style={{ color: video.tagColor, background: video.tagBg }}>
                    {video.tag}
                  </div>
                  <h4 className="demo-card-title">{video.title}</h4>
                  <p className="demo-card-desc">{video.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const SignTicker = () => {
  const signs = ['Hello', 'Thank You', 'Love', 'Family', 'Doctor', 'Emergency', 'Help', 'Friend', 'School', 'Work'];
  return (
    <div className="sign-ticker-wrap">
      <motion.div
        className="sign-ticker"
        animate={{ x: [0, -1035] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {[...signs, ...signs].map((sign, i) => (
          <div key={i} className="ticker-item">
            <span className="ticker-dot">•</span>
            {sign}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const Hero = () => {
  const [showDemo, setShowDemo] = useState(false);
  const { user } = useUser();

  return (
    <section className="hero">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="badge">Breaking Communication Barriers</span>
          <h1>Real-time Sign Language <br /><span className="gradient-text">Translation Powered by AI</span></h1>
          <p>
            Bridge the gap between silence and speech. Our advanced AI detects and translates
            sign language into text and speech instantly, empowering inclusive communication.
          </p>
          <div className="hero-btns">
            {!user && <Link to="/create-account" className="btn btn-primary">Get Started Now</Link>}
            <button className="btn btn-secondary" onClick={() => setShowDemo(true)}>
              <PlayCircle size={18} style={{ marginRight: 8 }} />
              Watch Demo
            </button>
          </div>
        </motion.div>

        <SignTicker />

        <motion.div
          className="hero-image-container"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <img src="/assets/hero.png" alt="SignBridge AI Demo" className="hero-image floating" />
          <div className="hero-glow"></div>
        </motion.div>
      </div>

      {showDemo && <DemoModal onClose={() => setShowDemo(false)} />}
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description, color, bgColor }) => (
  <motion.div
    className="card"
    whileHover={{ y: -8 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <div className="card-icon" style={{ backgroundColor: bgColor, color: color }}>
      <Icon size={32} />
    </div>
    <h3>{title}</h3>
    <p>{description}</p>
  </motion.div>
);

const AppPreview = () => {
  const navigate = useNavigate();
  return (
    <section className="app-preview" id="features">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Seamless Experience</span>
          <h2>A Mobile App That Understands You</h2>
          <p>The same powerful technology, right in your pocket. Experience the most intuitive sign language interface ever built.</p>
        </div>

        <div className="preview-grid">
          <div className="preview-info">
            <div className="info-item">
              <div className="info-icon"><Cpu /></div>
              <div>
                <h4>AI Sign Detection</h4>
                <p>Detect sign language using live camera or recordings with 99% accuracy.</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon"><GraduationCap /></div>
              <div>
                <h4>Interactive Lessons</h4>
                <p>Learn ASL and Telugu ISL through structured, fun modules.</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon"><Users /></div>
              <div>
                <h4>Community First</h4>
                <p>Connect with other signers and share your learning journey.</p>
              </div>
            </div>
          </div>

          <div className="mockup-container">
            {/* This mimics the SwiftUI HomeView design */}
            <div className="mobile-mockup">
              <div className="mockup-screen">
                <header className="mockup-header">
                  <div className="logo-small">SignBridge <span>AI</span></div>
                  <Bell size={20} color="#64748B" />
                </header>

                <div className="mockup-content">
                  <div className="mockup-section-label">QUICK ACTIONS</div>
                  <div className="ai-badge-small"><Cpu size={10} /> Powered by SignBridge AI</div>

                  <div className="main-feature-card">
                    <div className="feature-icon-bg"><Camera size={24} color="white" /></div>
                    <div>
                      <h3>AI Sign Detection</h3>
                      <p>Detect sign language using live camera</p>
                    </div>
                    <Hand size={80} className="hand-ghost" />
                  </div>

                  <div className="mini-cards-grid">
                    <div className="mini-card">
                      <div className="mini-icon-bg" style={{ backgroundColor: '#EEF2FF', color: '#6366F1' }}><Users size={16} /></div>
                      <h4>Community</h4>
                    </div>
                    <div className="mini-card cursor-pointer" onClick={() => navigate('/learn')}>
                      <div className="mini-icon-bg" style={{ backgroundColor: '#FCE7F3', color: '#EC4899' }}><GraduationCap size={16} /></div>
                      <h4>Learn Signs</h4>
                    </div>
                    <div className="mini-card cursor-pointer" onClick={() => navigate('/demo')}>
                      <div className="mini-icon-bg" style={{ backgroundColor: '#DCFCE7', color: '#22C55E' }}><PlayCircle size={16} /></div>
                      <h4>Demo Videos</h4>
                    </div>
                    <div className="mini-card cursor-pointer" onClick={() => navigate('/daily-words')}>
                      <div className="mini-icon-bg" style={{ backgroundColor: '#FEF3C7', color: '#F59E0B' }}><Calendar size={16} /></div>
                      <h4>Daily Words</h4>
                    </div>
                  </div>

                  <div className="recent-activity">
                    <div className="activity-header">
                      <span>RECENT ACTIVITY</span>
                      <a href="#">View All</a>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon-bg"><CheckCircle2 size={16} color="#22C55E" /></div>
                      <div>
                        <h5>Detected: Hello</h5>
                        <span>2 hours ago</span>
                      </div>
                      <span className="confidence">99%</span>
                    </div>
                  </div>

                  <div className="pro-tip">
                    <div className="tip-content">
                      <span className="tip-label">PRO TIP</span>
                      <p>Ensure good lighting for better camera accuracy.</p>
                    </div>
                    <Lightbulb size={32} color="rgba(255,255,255,0.3)" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

const CTA = () => (
  <section className="cta" id="download">
    <div className="container">
      <div className="cta-content">
        <h2>Ready to break the silence?</h2>
        <p>Join thousands of users who are already using SignBridge AI to communicate more effectively.</p>
        {/* Download buttons removed as per request */}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer>
    <div className="container">
      <div className="footer-content">
        <div className="footer-brand">
          <a href="#" className="logo">
            <Hand size={28} className="gradient-text-icon" />
            SignBridge <span>AI</span>
          </a>
          <p>Empowering the deaf and hard of hearing community with cutting-edge AI technology.</p>
          <div className="social-links">
            <a href="https://github.com/Punith919/SignBridge_ai_website" target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-links-group">
            <h4>Product</h4>
            <ul>
              <li><a href="#">Features</a></li>
              <li><a href="#">AI Models</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Updates</a></li>
            </ul>
          </div>
          <div className="footer-links-group">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>
          <div className="footer-links-group">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 SignBridge AI. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

/* ── Meteor shower particles data ── */
const METEORS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 60}%`,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 3,
  duration: 0.8 + Math.random() * 1.2,
  size: 1 + Math.random() * 2,
  angle: 210 + Math.random() * 30,
}));

const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: `${Math.random() * 100}%`,
  y: `${Math.random() * 100}%`,
  size: 1 + Math.random() * 2.5,
  delay: Math.random() * 4,
  duration: 2 + Math.random() * 3,
}));

const LOADING_TEXTS = [
  'Initializing Neural Networks...',
  'Calibrating Sign Detectors...',
  'Loading AI Models...',
  'Powering Up SignBridge...',
];

const Preloader = () => {
  const [loadingText, setLoadingText] = useState(LOADING_TEXTS[0]);
  const [textIdx, setTextIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIdx(prev => {
        const next = (prev + 1) % LOADING_TEXTS.length;
        setLoadingText(LOADING_TEXTS[next]);
        return next;
      });
    }, 600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 100 : prev + 2));
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(12px)', transition: { duration: 0.9, ease: [0.43, 0.13, 0.23, 0.96] } }}
    >
      {/* Deep space background */}
      <div className="preloader-space-bg" />

      {/* Floating star particles */}
      <div className="preloader-stars">
        {PARTICLES.map(p => (
          <motion.div
            key={p.id}
            className="star-particle"
            style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
            transition={{ delay: p.delay, duration: p.duration, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Meteor shower */}
      <div className="preloader-meteors">
        {METEORS.map(m => (
          <motion.div
            key={m.id}
            className="meteor"
            style={{
              top: m.top,
              left: m.left,
              width: `${60 + m.size * 30}px`,
              height: `${m.size}px`,
              rotate: `${m.angle}deg`,
            }}
            initial={{ opacity: 0, scaleX: 0, x: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scaleX: [0, 1, 0],
              x: [0, 200],
              y: [0, 200],
            }}
            transition={{
              delay: m.delay,
              duration: m.duration,
              repeat: Infinity,
              repeatDelay: 2 + Math.random() * 3,
              ease: 'easeIn',
            }}
          />
        ))}
      </div>

      {/* Animated nebula blobs */}
      <div className="preloader-nebulas">
        <motion.div
          className="nebula nebula-1"
          animate={{ scale: [1, 1.3, 1], x: [0, 60, 0], y: [0, 30, 0], rotate: [0, 60, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="nebula nebula-2"
          animate={{ scale: [1, 1.2, 1], x: [0, -50, 0], y: [0, -60, 0], rotate: [0, -45, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="nebula nebula-3"
          animate={{ scale: [1, 1.15, 1], x: [0, 30, 0], y: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
      </div>

      {/* Main content */}
      <div className="preloader-content">
        {/* Orbiting rings + logo */}
        <motion.div
          className="preloader-logo-wrapper"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.1 }}
        >
          <div className="preloader-orbit-system">
            {/* Outer orbit ring */}
            <motion.div
              className="orbit-ring orbit-ring-outer"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              <div className="orbit-dot orbit-dot-outer" />
            </motion.div>
            {/* Middle orbit ring */}
            <motion.div
              className="orbit-ring orbit-ring-mid"
              animate={{ rotate: -360 }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            >
              <div className="orbit-dot orbit-dot-mid" />
            </motion.div>
            {/* Logo core */}
            <div className="preloader-logo-core">
              <motion.div
                className="core-glow-ring"
                animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="core-glow-ring core-glow-ring-2"
                animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              />
              <Hand size={52} className="preloader-hand-icon" />
            </div>
          </div>
        </motion.div>

        {/* Brand name */}
        <motion.div
          className="preloader-brand"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7, ease: 'easeOut' }}
        >
          <h1 className="preloader-title">
            Sign<span className="preloader-title-accent">Bridge</span>{' '}
            <span className="preloader-title-ai">AI</span>
          </h1>
          <p className="preloader-tagline">AI-Powered Sign Language Translation</p>
        </motion.div>

        {/* Animated loading text */}
        <motion.div
          className="preloader-status-row"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span className="preloader-status-dot" />
          <AnimatePresence mode="wait">
            <motion.span
              key={textIdx}
              className="preloader-status-text"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              {loadingText}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          className="preloader-progress-wrap"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <div className="preloader-progress-track">
            <motion.div
              className="preloader-progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
            <div className="preloader-progress-shimmer" />
          </div>
          <div className="preloader-progress-labels">
            <span className="preloader-progress-pct">{progress}%</span>
            <span className="preloader-progress-label">Loading</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const DemoVideoFeatureCard = () => {
  const navigate = useNavigate();
  return (
    <motion.div
      className="card"
      style={{ cursor: 'pointer' }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300 }}
      onClick={() => navigate('/demo')}
    >
      <div className="card-icon" style={{ backgroundColor: '#F5F3FF', color: '#8B5CF6' }}>
        <PlayCircle size={32} />
      </div>
      <h3>Demo Videos</h3>
      <p>Test the AI with pre-recorded videos to see the magic in action.</p>
    </motion.div>
  );
};

const CommunitySection = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('http://localhost:5001/posts/');
        const data = await response.json();
        setPosts(data.slice(0, 3)); // Show only first 3 posts
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <section className="community-section" id="community">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">SignBridge Community</span>
          <h2>Voices from our community</h2>
          <p>Join thousands of users sharing their journey and tips.</p>
        </div>

        <div className="posts-grid">
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="post-card skeleton">
                <div style={{ height: '200px' }}></div>
              </div>
            ))
          ) : (
            posts.map((post, idx) => (
              <motion.div
                key={post.id}
                className="post-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="post-header">
                  <div className="user-avatar-mini">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.user_name}`} alt="User" />
                  </div>
                  <div className="user-meta">
                    <span className="user-name">{post.user_name}</span>
                    <span className="post-date">{new Date(post.created_at).toLocaleDateString()}</span>
                  </div>
                  <span className="post-category-tag">{post.category}</span>
                </div>
                <h3 className="post-title">{post.title}</h3>
                <p className="post-content">{post.content}</p>
                <div className="post-footer">
                  <span className="likes-count">❤️ {post.likes_count} Likes</span>
                  <button className="btn-read-more">Read More</button>
                </div>
              </motion.div>
            ))
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/create-account" className="btn btn-secondary">Join the Community</Link>
        </div>
      </div>
    </section>
  );
};

const LandingPage = () => {
  return (
    <>
      <Hero />
      <section className="stats">
        <div className="container grid">
          <div className="stat-item">
            <h3>99%</h3>
            <p>Recognition Accuracy</p>
          </div>
          <div className="stat-item">
            <h3>50+</h3>
            <p>Supported Signs</p>
          </div>
          <div className="stat-item">
            <h3>10k+</h3>
            <p>Active Users</p>
          </div>
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Real-time Detection</p>
          </div>
        </div>
      </section>

      <AppPreview />

      <section className="features-grid">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Core Features</span>
            <h2>Everything you need to communicate</h2>
          </div>
          <div className="grid">
            <Link to="/demo" style={{ textDecoration: 'none', color: 'inherit' }}>
              <FeatureCard
                icon={Camera}
                title="Live Translation"
                description="Point your camera and get instant text-to-speech translation of your signs."
                color="#6366F1"
                bgColor="#EEF2FF"
              />
            </Link>
            <Link to="/learn" style={{ textDecoration: 'none', color: 'inherit' }}>
              <FeatureCard
                icon={GraduationCap}
                title="Learn ASL & ISL"
                description="Comprehensive courses covering American and Telugu Indian Sign Language."
                color="#EC4899"
                bgColor="#FCE7F3"
              />
            </Link>
            <Link to="/community" style={{ textDecoration: 'none', color: 'inherit' }}>
              <FeatureCard
                icon={Users}
                title="Community Support"
                description="Share experiences and learn from a global community of sign language users."
                color="#22C55E"
                bgColor="#DCFCE7"
              />
            </Link>
            <DemoVideoFeatureCard />
            <Link to="/daily-words" style={{ textDecoration: 'none', color: 'inherit' }}>
              <FeatureCard
                icon={Calendar}
                title="Daily Practice"
                description="Daily words and phrases to keep your sign language skills sharp."
                color="#F59E0B"
                bgColor="#FEF3C7"
              />
            </Link>
            <Link to="/advanced-ai" style={{ textDecoration: 'none', color: 'inherit' }}>
              <FeatureCard
                icon={Cpu}
                title="Advanced AI"
                description="Powered by state-of-the-art neural networks for maximum precision."
                color="#0F172A"
                bgColor="#F1F5F9"
              />
            </Link>
          </div>
        </div>
      </section>

      <CommunitySection />

      <CTA />
    </>
  );
};

import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <UserProvider>
      <Router>
        <ScrollToTop />
        <div className="app">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <Preloader key="preloader" />
            ) : (
              <main>
                <Routes>
                  <Route path="/" element={<><Navbar /><LandingPage /><Footer /></>} />
                  <Route path="/login" element={<><Navbar /><LoginView /><Footer /></>} />
                  <Route path="/create-account" element={<><Navbar /><CreateAccountView /><Footer /></>} />
                  <Route path="/forgot-password" element={<><Navbar /><ForgotPasswordView /><Footer /></>} />
                  <Route path="/learn" element={<><Navbar /><LearnSignsView /><Footer /></>} />
                  <Route path="/learn/asl" element={<AlphabetDetailView type="ASL" />} />
                  <Route path="/learn/isl" element={<AlphabetDetailView type="ISL" />} />
                  <Route path="/learn/numbers" element={<NumbersDetailView />} />
                  <Route path="/daily-words" element={<><Navbar /><DailyWordsView /><Footer /></>} />
                  <Route path="/learn/basic-conversation" element={<BasicConversationView />} />
                  <Route path="/learn/daily-use" element={<PracticalDailyWordsView />} />
                  <Route path="/learn/emergency" element={<EmergencyWordsView />} />
                  <Route path="/demo" element={<AIScannerView />} />
                  <Route path="/profile" element={<><Navbar /><ProfileView /><Footer /></>} />
                  <Route path="/profile/personal" element={<><Navbar /><PersonalInfoView /><Footer /></>} />
                  <Route path="/profile/languages" element={<><Navbar /><LanguageSettingsView /><Footer /></>} />
                  <Route path="/profile/accessibility" element={<><Navbar /><AccessibilitySettingsView /><Footer /></>} />
                  <Route path="/profile/history" element={<><Navbar /><TranslationHistoryView /><Footer /></>} />
                  <Route path="/profile/support" element={<><Navbar /><SupportView /><Footer /></>} />
                  <Route path="/community" element={<><Navbar /><CommunitySupportView /><Footer /></>} />
                  <Route path="/advanced-ai" element={<AdvancedAIView />} />
                </Routes>
              </main>
            )}
          </AnimatePresence>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;
