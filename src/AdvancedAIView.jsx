import React from 'react';
import { motion } from 'framer-motion';
import {
    Cpu,
    Zap,
    Camera,
    Hand,
    Layers,
    Activity,
    CheckCircle2,
    Eye,
    Move,
    Brain,
    Settings2,
    Clock,
    ShieldCheck,
    Layout,
    Globe,
    Smartphone,
    Target,
    BarChart3,
    Sun,
    AlertTriangle,
    Map,
    Mic,
    PlayCircle,
    ArrowRight,
    ChevronLeft,
    TrendingUp
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const AdvancedAIView = () => {
    const navigate = useNavigate();

    const stats = [
        { label: "Recognition Accuracy", value: "99.2%", icon: Target, color: "#22C55E" },
        { label: "Prediction Latency", value: "< 45ms", icon: Zap, color: "#F59E0B" },
        { label: "Processing Speed", value: "30 FPS", icon: BarChart3, color: "#6366F1" },
        { label: "Confidence", value: "0.85", icon: Sun, color: "#EC4899" }
    ];

    const techStack = [
        { icon: Eye, title: "Computer Vision", color: "#6366F1", bg: "#EEF2FF", desc: "Blazing fast pixel processing for object tracking and movement analysis." },
        { icon: Move, title: "MediaPipe Tracking", color: "#8B5CF6", bg: "#F5F3FF", desc: "Robust open-source library for high-fidelity hand landmark detection." },
        { icon: Brain, title: "ML Classifier", color: "#EC4899", bg: "#FCE7F3", desc: "Custom trained neural network models for precise sign classification." },
        { icon: Settings2, title: "Feature Engineering", color: "#F59E0B", bg: "#FEF3C7", desc: "Advanced normalization ensuring accuracy across different hand sizes." },
        { icon: Zap, title: "Real-time Engine", color: "#22C55E", bg: "#DCFCE7", desc: "Optimized pipeline for sub-50ms latency on mobile devices." },
        { icon: Layers, title: "Gesture Mapping", color: "#EC4899", bg: "#FCE7F3", desc: "Spatio-temporal mapping of gestures into an NLP sequence." }
    ];

    const steps = [
        { icon: Camera, title: "Video Capture", desc: "Obtains high-frame rate stream from camera." },
        { icon: Hand, title: "Hand Detection", desc: "AI identifies and isolates the hand region." },
        { icon: Layers, title: "Landmark Map", desc: "Extracts precise 3D joint coordinates." },
        { icon: Brain, title: "Prediction", desc: "Model classifies the sign accurately." }
    ];

    return (
        <div className="advanced-ai-page bg-white min-h-screen font-inter overflow-x-hidden">
             {/* Fully Centered Hero Section */}
            <section className="pt-10 pb-16 md:pt-20 md:pb-24 w-full text-center relative border-b border-slate-50">

                {/* Background glow for hero */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-indigo-50/50 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
                
                 <div className="container flex flex-col items-center">
                    <div className="w-full flex justify-start mb-6 md:mb-10">
                        <button 
                            className="flex items-center gap-1.5 font-semibold text-sm text-slate-600 hover:text-indigo-600 transition-colors bg-white/80 py-2 px-3 rounded-lg border border-slate-100 shadow-sm"
                            onClick={() => navigate(-1)}
                        >
                            <ChevronLeft size={18} />
                            <span>Back to Home</span>
                        </button>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl w-full flex flex-col items-center"
                    >
                        <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold mb-6 uppercase tracking-widest shadow-sm border border-indigo-100/50">
                            The Science of Sign
                        </span>
                        
                         <h1 className="text-3xl md:text-4xl lg:text-4xl font-extrabold mb-5 leading-tight tracking-tight text-slate-900 font-outfit text-center">
                            Advanced AI Engine for <br className="hidden md:block"/>
                            <span className="gradient-text">Sign Language Recognition</span>
                        </h1>
                        
                        <p className="text-sm md:text-base text-slate-500 max-w-2xl mx-auto mb-8 leading-relaxed text-center px-6">

                            SignBridge AI leverages state-of-the-art computer vision and deep learning 
                            to transform complex hand gestures into real-time digital communication.
                        </p>
                        
                         <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12 w-full sm:w-auto px-6">
                            <Link to="/demo" className="btn btn-primary px-7 py-3 shadow-md w-full sm:w-auto text-sm font-bold flex items-center justify-center">
                                <Zap size={18} className="mr-2" />
                                Try AI Demo
                            </Link>
                            <a href="#tech" className="btn btn-secondary px-7 py-3 bg-white border border-slate-200 w-full sm:w-auto text-sm font-bold flex items-center justify-center">
                                View Technology
                            </a>
                        </div>

                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="w-full max-w-4xl relative group"
                    >
                        <div className="bg-white p-2.5 rounded-[32px] shadow-2xl shadow-indigo-100/50 border border-slate-100 overflow-hidden relative">
                            <img 
                                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200" 
                                alt="AI Analysis Visualization" 
                                className="w-full h-[280px] sm:h-[350px] md:h-[420px] rounded-[24px] object-cover"
                            />
                            {/* Floating overlay badge */}
                            <div className="absolute bottom-6 right-6 lg:bottom-10 lg:right-10 bg-white/95 backdrop-blur shadow-xl border border-indigo-50 p-4 rounded-2xl hidden sm:flex items-center gap-4 transition-transform group-hover:scale-105">
                                <div className="bg-indigo-600 text-white p-2.5 rounded-xl">
                                    <Activity size={18} />
                                </div>
                                <div className="text-left pr-2">
                                    <div className="text-[10px] font-bold text-indigo-600 tracking-widest mb-0.5">LIVE TRACKING</div>
                                    <div className="text-sm font-bold text-slate-900">21 Landmarks Map</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </section>

             {/* How It Works Section */}
            <section className="py-16 md:py-24 bg-white w-full text-center">
                <div className="container flex flex-col items-center">
                    <div className="max-w-2xl w-full mb-12 flex flex-col items-center">
                        <span className="text-indigo-600 font-bold text-[10px] tracking-[0.2em] uppercase mb-3 block">Our Process</span>
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-4 font-outfit text-center text-balance">How the Engine Processes Signs</h2>
                        <div className="w-10 h-0.5 bg-indigo-600 rounded-full mb-5"></div>
                        <p className="text-sm md:text-base text-slate-500 max-w-lg text-center leading-relaxed">Our intelligent pipeline works in milliseconds to deliver instant results with military-grade precision.</p>
                    </div>


                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch w-full max-w-6xl">
                        {steps.map((step, idx) => (
                            <motion.div 
                                key={idx}
                                whileHover={{ y: -8 }}
                                className="bg-slate-50/50 rounded-[32px] p-8 flex flex-col items-center justify-between h-full border border-slate-100/50 hover:bg-white hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300"
                            >
                                <div className="flex flex-col items-center text-center">
                                    <div className="w-16 h-16 bg-white text-indigo-600 rounded-[20px] flex items-center justify-center mb-8 shadow-sm border border-slate-100">
                                        <step.icon size={28} />
                                    </div>
                                    <div className="text-[10px] font-bold text-indigo-600 mb-3 tracking-widest uppercase opacity-60">Phase {idx + 1}</div>
                                    <h4 className="text-lg font-bold text-slate-900 mb-3">{step.title}</h4>
                                    <p className="text-sm text-slate-500 leading-relaxed px-2">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


             {/* Core Technologies Section */}
            <section id="tech" className="py-16 md:py-24 bg-white w-full text-center scroll-mt-24">
                 <div className="container flex flex-col items-center">
                    <div className="max-w-2xl w-full mb-12 flex flex-col items-center">
                        <span className="text-indigo-600 font-bold text-[10px] tracking-[0.2em] uppercase mb-3 block">Engine DNA</span>
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-4 font-outfit text-center text-balance">Powered by Industry-Leading Tech</h2>
                        <div className="w-10 h-0.5 bg-indigo-600 rounded-full"></div>
                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch w-full max-w-6xl">
                        {techStack.map((tech, idx) => (
                            <motion.div 
                                key={idx}
                                whileHover={{ y: -5 }}
                                className="bg-white rounded-[32px] p-10 flex flex-col items-center justify-start h-full border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 text-center"
                            >
                                <div 
                                    className="w-20 h-20 rounded-[28px] flex items-center justify-center mb-8 shadow-inner"
                                    style={{ backgroundColor: tech.bg, color: tech.color }}
                                >
                                    <tech.icon size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4">{tech.title}</h3>
                                <p className="text-sm md:text-base text-slate-500 leading-relaxed max-w-xs mx-auto">{tech.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


             {/* Feature Highlights Grid */}
            <section className="py-16 md:py-24 bg-white w-full border-t border-slate-100 text-center">
                 <div className="container flex flex-col items-center">
                    <div className="max-w-2xl w-full mb-12 flex flex-col items-center">
                        <span className="text-indigo-600 font-bold text-[10px] tracking-[0.2em] uppercase mb-3 block">Capabilities</span>
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-4 font-outfit text-center text-balance">Engineered for the Real World</h2>
                        <div className="w-10 h-0.5 bg-indigo-600 rounded-full"></div>
                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl px-4 md:px-0">
                        {[
                            { icon: Clock, title: "Live Detection", desc: "Process signs as you make them without recordings or processing delays." },
                            { icon: ShieldCheck, title: "Confidence Scores", desc: "Get real-time feedback on the model's certainty for every detection." },
                            { icon: Layout, title: "Stable Outputs", desc: "Proprietary smoothing algorithms prevent erratic results and jitter." },
                            { icon: Globe, title: "Multi-language", desc: "Expertly trained on American (ASL) and Indian (ISL) gesture sets." },
                            { icon: Smartphone, title: "Mobile Optimized", desc: "Advanced quantization allows full engine performance on mobile CPUs." },
                            { icon: Cpu, title: "Hardware Boost", desc: "Native support for GPU and NPU acceleration across platforms." }
                        ].map((feature, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center group">
                                <div className="text-indigo-600 mb-6 bg-indigo-50/50 p-4 rounded-3xl transition-transform group-hover:scale-110">
                                    <feature.icon size={28} />
                                </div>
                                <h4 className="font-bold text-lg text-slate-900 mb-3">{feature.title}</h4>
                                <p className="text-sm md:text-base text-slate-500 leading-relaxed text-center max-w-xs">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


             {/* Benchmarks Section - Professional & Clean */}
            <section className="py-16 md:py-24 bg-slate-50/50 border-y border-slate-100 w-full text-center overflow-hidden">
                <div className="container flex flex-col items-center">
                    <div className="max-w-3xl w-full mb-12 flex flex-col items-center">
                        <span className="text-indigo-600 font-bold text-[10px] tracking-[0.2em] uppercase mb-3 block">Industry Standards</span>
                        <h2 className="text-2xl md:text-3xl lg:text-3xl font-bold mb-4 text-slate-900 font-outfit tracking-tight text-center text-balance">Exceptional Performance Metrics</h2>
                        <p className="text-slate-500 text-sm md:text-base max-w-xl text-center leading-relaxed px-4">Validated through rigorous testing and real-world deployment benchmarks for highest precision.</p>
                    </div>


                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 w-full max-w-6xl">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center">
                                <div 
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-slate-100"
                                    style={{ color: stat.color, backgroundColor: 'white' }}
                                >
                                    <stat.icon size={26} strokeWidth={2} />
                                </div>
                                <div className="text-3xl md:text-3xl lg:text-4xl font-extrabold mb-2 tracking-tighter text-slate-900">{stat.value}</div>
                                <div className="text-[10px] md:text-[11px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Integrated Library/Signs section */}
                    <div className="mt-24 md:mt-32 w-full flex flex-col items-center">
                        <div className="max-w-xl mx-auto mb-10 text-center">
                            <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3 font-outfit">Growing Capabilities</h3>
                            <p className="text-sm text-slate-500">Currently recognizing over 50+ signs including:</p>
                        </div>
                        
                        <div className="flex flex-wrap justify-center gap-3 w-full max-w-3xl px-4">
                            {['Hello', 'Thank You', 'I Love You', 'Help', 'Friend', 'Family', 'Doctor', 'Emergency', 'Water', 'Food', 'Yes', 'No', 'A-Z Alphabets', '0-9 Numbers', 'Call Doctor'].map((sign, idx) => (
                                <span 
                                    key={idx} 
                                    className="px-5 py-2.5 bg-white text-slate-600 rounded-xl text-[13px] font-semibold border border-slate-100 hover:border-indigo-200 hover:text-indigo-600 hover:shadow-sm transition-all cursor-default"
                                >
                                    {sign}
                                </span>
                            ))}
                        </div>
                        <p className="mt-10 text-slate-400 text-xs font-medium tracking-wide">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></span>
                            Training on 10+ new regional gestures weekly
                        </p>
                    </div>
                </div>
            </section>


             {/* Call to Action - Modern & Integrated */}
            <section className="py-24 md:py-32 bg-white w-full text-center">
                <div className="container max-w-4xl flex flex-col items-center">
                    <div className="w-full bg-slate-900 rounded-[40px] p-10 md:p-20 text-white relative overflow-hidden shadow-2xl">
                        {/* Abstract background graphics */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>
                        
                        <div className="relative z-10 flex flex-col items-center">
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-white leading-tight font-outfit text-center">
                                Witness the Future of <br className="hidden md:block"/>
                                Inclusive Intelligence
                            </h2>
                            <p className="text-slate-400 text-base md:text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
                                Join us in pushing the boundaries of what's possible with Sign Language Recognition. 
                                Try our real-time engine now.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full">
                                <Link 
                                    to="/demo" 
                                    className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-base shadow-[0_10px_30px_rgba(79,70,229,0.3)] hover:bg-indigo-500 hover:-translate-y-1 transition-all flex items-center justify-center w-full sm:w-auto"
                                >
                                    <PlayCircle size={20} className="mr-2.5" />
                                    Launch AI Demo
                                </Link>
                                <Link 
                                    to="/create-account" 
                                    className="px-10 py-4 bg-white/10 text-white rounded-2xl font-bold text-base border border-white/10 backdrop-blur-md hover:bg-white/20 transition-all flex items-center justify-center w-full sm:w-auto"
                                >
                                    Get Started Free 
                                    <ArrowRight size={20} className="ml-2.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default AdvancedAIView;
