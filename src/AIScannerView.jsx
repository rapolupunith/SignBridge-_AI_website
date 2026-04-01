import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronLeft,
    Camera,
    PlayCircle,
    RefreshCw,
    Cpu,
    CheckCircle2,
    Clock,
    Upload,
    Zap,
    FileVideo,
    X,
    Play,
    Pause,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const demoVideos = [
    {
        name: 'hello_fixed.mp4',
        label: 'Hello',
        src: '/assets/hello_fixed.mp4',
        tagColor: '#22C55E',
        tagBg: '#DCFCE7',
        time: '2 min ago',
    },
    {
        name: 'thankyou_3.mp4',
        label: 'Thank You',
        src: '/assets/thankyou_3.mp4',
        tagColor: '#6366F1',
        tagBg: '#EEF2FF',
        time: '5 min ago',
    },
    {
        name: 'bad_10.mp4',
        label: 'Bad',
        src: '/assets/bad_10.mp4',
        tagColor: '#F59E0B',
        tagBg: '#FEF3C7',
        time: '10 min ago',
    },
    {
        name: 'fine_4.mp4',
        label: 'Fine',
        src: '/assets/fine_4.mp4',
        tagColor: '#EC4899',
        tagBg: '#FCE7F3',
        time: '15 min ago',
    },
];

const howItWorks = [
    { icon: Upload, color: '#6366F1', bg: '#EEF2FF', title: 'Select a Demo Video', desc: 'Choose from pre-recorded sign videos below.' },
    { icon: Cpu, color: '#22C55E', bg: '#DCFCE7', title: 'AI Analyses Signs', desc: 'Our MediaPipe + ML Classifier engine processes every frame in real-time.' },
    { icon: Zap, color: '#F59E0B', bg: '#FEF3C7', title: 'Get Instant Results', desc: 'See the detected sign label, confidence score, and translation instantly.' },
];

/* ─── Video Picker Modal ─── */
const VideoPicker = ({ onSelect, onClose }) => (
    <AnimatePresence>
        <motion.div
            className="vp-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <motion.div
                className="vp-modal"
                initial={{ opacity: 0, scale: 0.92, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 30 }}
                transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            >
                <div className="vp-header">
                    <div>
                        <h3 className="vp-title">Choose Demo Video</h3>
                        <p className="vp-sub">Select a pre-recorded sign video to analyse</p>
                    </div>
                    <button className="vp-close" onClick={onClose}><X size={20} /></button>
                </div>

                <div className="vp-grid">
                    {demoVideos.map((v) => (
                        <motion.button
                            key={v.name}
                            className="vp-card"
                            whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(0,0,0,0.1)' }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => { onSelect(v); onClose(); }}
                        >
                            {/* Thumbnail: native video poster */}
                            <div className="vp-thumb">
                                <video
                                    src={v.src}
                                    className="vp-video-thumb"
                                    muted
                                    playsInline
                                    preload="metadata"
                                />
                                <div className="vp-thumb-overlay">
                                    <div className="vp-play-icon">
                                        <Play size={28} fill="white" color="white" />
                                    </div>
                                </div>
                            </div>
                            <div className="vp-card-body">
                                <span
                                    className="vp-tag"
                                    style={{ color: v.tagColor, background: v.tagBg }}
                                >
                                    {v.label}
                                </span>
                                <p className="vp-name">{v.name}</p>
                            </div>
                        </motion.button>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    </AnimatePresence>
);

/* ─── Main View ─── */
const AIScannerView = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [showPicker, setShowPicker] = useState(false);
    const [selected, setSelected] = useState(null);
    const [playing, setPlaying] = useState(false);
    const [detected, setDetected] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const videoRef = useRef(null);

    React.useEffect(() => {
        const params = new URLSearchParams(location.search);
        const videoName = params.get('v');
        if (videoName) {
            const found = demoVideos.find(v => v.name === videoName);
            if (found) {
                setSelected(found);
            }
        }
    }, [location]);

    const handleSelect = (video) => {
        setSelected(video);
        setDetected(null);
        setPlaying(false);
        setAnalyzing(false);
    };

    const handleReset = () => {
        setSelected(null);
        setDetected(null);
        setPlaying(false);
        setAnalyzing(false);
        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    };

    const handleVideoEnded = () => {
        setPlaying(false);
        setAnalyzing(true);
        setTimeout(() => {
            setAnalyzing(false);
            setDetected(selected);
            
            // Save to translation history
            const history = JSON.parse(localStorage.getItem('translation_history') || '[]');
            const newEntry = {
                id: Date.now(),
                word: selected.label,
                date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                type: 'Internal Video',
                score: '99%',
                videoName: selected.name
            };
            localStorage.setItem('translation_history', JSON.stringify([newEntry, ...history].slice(0, 20)));
        }, 1800);
    };

    const togglePlay = () => {
        if (!videoRef.current) return;
        if (playing) {
            videoRef.current.pause();
            setPlaying(false);
        } else {
            videoRef.current.play();
            setPlaying(true);
        }
    };

    return (
        <div className="ai-scanner-view">
            {/* ── Header ── */}
            <header className="detail-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={24} />
                </button>
                <h3>AI Sign Scanner</h3>
                <div className="aisv-ready-pill">
                    <span className="aisv-dot" />
                    Demo Detection Ready
                </div>
            </header>

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="aisv-subtitle">
                        Analyze pre-recorded sign videos with AI — no camera needed
                    </p>

                    <div className="aisv-grid">

                        {/* ── LEFT column ── */}
                        <div className="aisv-left">

                            {/* Scanner / Video Preview Card */}
                            <div className="aisv-scanner-card">
                                <div className="aisv-card-top">
                                    <span className="aisv-card-label">Scanner Preview</span>
                                    <span className="aisv-model-tag">
                                        <Cpu size={12} style={{ marginRight: 4 }} />
                                        MediaPipe + ML Classifier
                                    </span>
                                </div>

                                <div className="aisv-preview-box">
                                    {/* Corner brackets always visible */}
                                    <div className="aisv-corner aisv-corner-tl" />
                                    <div className="aisv-corner aisv-corner-tr" />
                                    <div className="aisv-corner aisv-corner-bl" />
                                    <div className="aisv-corner aisv-corner-br" />

                                    {selected ? (
                                        /* ── Video player area ── */
                                        <div className="aisv-video-wrap">
                                            <video
                                                ref={videoRef}
                                                src={selected.src}
                                                className="aisv-video"
                                                onEnded={handleVideoEnded}
                                                playsInline
                                            />
                                            {/* Play/Pause overlay */}
                                            <button className="aisv-play-overlay" onClick={togglePlay}>
                                                {playing
                                                    ? <Pause size={36} fill="white" color="white" />
                                                    : <Play size={36} fill="white" color="white" />}
                                            </button>

                                            {/* Analysing overlay after video ends */}
                                            {analyzing && (
                                                <motion.div
                                                    className="aisv-analyzing-overlay"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                >
                                                    <motion.div
                                                        className="aisv-scan-line"
                                                        animate={{ y: ['0%', '100%', '0%'] }}
                                                        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                                                    />
                                                    <FileVideo size={32} color="#22C55E" />
                                                    <p className="aisv-scan-msg">Analysing signs…</p>
                                                </motion.div>
                                            )}

                                            {/* Detected result overlay */}
                                            {detected && !analyzing && (
                                                <motion.div
                                                    className="aisv-detected-overlay"
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                >
                                                    <CheckCircle2 size={36} color="#22C55E" />
                                                    <p className="aisv-detected-label" style={{ color: detected.tagColor }}>
                                                        {detected.label}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </div>
                                    ) : (
                                        /* ── Empty state ── */
                                        <div className="aisv-empty">
                                            <Camera size={44} color="#CBD5E1" />
                                            <p className="aisv-empty-title">Select a demo sign video</p>
                                            <p className="aisv-empty-sub">for AI detection</p>
                                        </div>
                                    )}
                                </div>

                                <p className="aisv-files-hint">
                                    Supported demo files: hello_fixed, thankyou_3, bad_10, fine_4
                                </p>
                            </div>

                            {/* Detection Result */}
                            <div className={`aisv-result-card ${detected ? 'aisv-result-active' : ''}`}>
                                <p className="aisv-result-label">Detection Result</p>
                                {analyzing ? (
                                    <div className="aisv-result-scanning">
                                        <motion.span
                                            animate={{ opacity: [1, 0.3, 1] }}
                                            transition={{ duration: 0.8, repeat: Infinity }}
                                        >
                                            Processing video frames…
                                        </motion.span>
                                    </div>
                                ) : detected ? (
                                    <div className="aisv-result-success">
                                        <span
                                            className="aisv-result-tag"
                                            style={{ color: detected.tagColor, background: detected.tagBg }}
                                        >
                                            {detected.label}
                                        </span>
                                        <p className="aisv-result-text">
                                            Sign detected with <b>99% confidence</b> from {detected.name}
                                        </p>
                                    </div>
                                ) : (
                                    <p className="aisv-result-placeholder">
                                        {selected
                                            ? `Video loaded: ${selected.name} — press ▶ to play and analyse.`
                                            : 'No detection yet. Choose a demo video to begin AI analysis.'}
                                    </p>
                                )}
                            </div>

                            {/* Action Buttons */}
                            <button
                                className="aisv-choose-btn"
                                onClick={() => setShowPicker(true)}
                            >
                                <PlayCircle size={20} style={{ marginRight: 10 }} />
                                Choose Demo Video
                            </button>
                            <button
                                className="aisv-try-btn"
                                onClick={handleReset}
                            >
                                <RefreshCw size={18} style={{ marginRight: 8, opacity: 0.85 }} />
                                Try Another Video
                            </button>
                        </div>

                        {/* ── RIGHT column ── */}
                        <div className="aisv-right">

                            {/* Recent Demo Videos */}
                            <div className="aisv-section-card">
                                <div className="aisv-section-header">
                                    <Clock size={16} color="#64748B" />
                                    <span>Recent Demo Videos</span>
                                </div>
                                <div className="aisv-recent-list">
                                    {demoVideos.map((v) => (
                                        <motion.div
                                            key={v.name}
                                            className={`aisv-recent-item ${selected?.name === v.name ? 'aisv-recent-active' : ''}`}
                                            whileHover={{ x: 4 }}
                                            onClick={() => handleSelect(v)}
                                        >
                                            <div className="aisv-recent-icon" style={{ background: v.tagBg }}>
                                                <PlayCircle size={16} color={v.tagColor} />
                                            </div>
                                            <div className="aisv-recent-info">
                                                <span className="aisv-recent-name">{v.name}</span>
                                                <span className="aisv-recent-time">{v.time}</span>
                                            </div>
                                            <span
                                                className="aisv-recent-tag"
                                                style={{ color: v.tagColor, background: v.tagBg }}
                                            >
                                                {v.label}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* How it works */}
                            <div className="aisv-section-card">
                                <div className="aisv-section-header">
                                    <Zap size={16} color="#64748B" />
                                    <span>How It Works</span>
                                </div>
                                <div className="aisv-how-list">
                                    {howItWorks.map((step, i) => (
                                        <div key={i} className="aisv-how-step">
                                            <div className="aisv-how-icon" style={{ background: step.bg }}>
                                                <step.icon size={20} color={step.color} />
                                            </div>
                                            <div className="aisv-how-info">
                                                <span className="aisv-how-title">{step.title}</span>
                                                <span className="aisv-how-desc">{step.desc}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Video Picker Modal */}
            {showPicker && (
                <VideoPicker
                    onSelect={handleSelect}
                    onClose={() => setShowPicker(false)}
                />
            )}
        </div>
    );
};

export default AIScannerView;
