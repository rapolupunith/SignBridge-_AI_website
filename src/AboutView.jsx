import React from 'react';
import { motion } from 'framer-motion';
import { Hand, Globe, Users, Heart, Shield, Award, ChevronLeft, Target, Eye, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutView = () => {
    const navigate = useNavigate();

    const values = [
        { icon: Heart, title: "Empathy First", desc: "We build with the deaf community, not just for them, ensuring every feature solves a real-world barrier.", color: "#EF4444", bg: "#FEF2F2" },
        { icon: Globe, title: "Universal Access", desc: "Our goal is to make sign language as accessible as spoken language, bridging global communication gaps.", color: "#3B82F6", bg: "#EFF6FF" },
        { icon: Shield, title: "Privacy & Trust", desc: "Communication is personal. We ensure your data and video streams are processed securely and privately.", color: "#10B981", bg: "#ECFDF5" }
    ];

    const milestones = [
        { year: "2024", title: "The Spark", desc: "SignBridge AI was founded with a mission to use AI for social good." },
        { year: "2025", title: "Real-time Breakthrough", desc: "Successfully achieved sub-50ms latency for sign-to-speech translation." },
        { year: "2026", title: "Global Reach", desc: "Supporting over 50+ signs across ASL and ISL with 99% accuracy." }
    ];

    return (
        <div className="about-page bg-white min-h-screen font-inter">
            {/* Header / Back navigation */}
            <div className="container py-8 flex justify-start">
                <button 
                    className="flex items-center gap-1.5 font-semibold text-sm text-slate-600 hover:text-indigo-600 transition-colors bg-white/80 py-2 px-3 rounded-lg border border-slate-100 shadow-sm"
                    onClick={() => navigate(-1)}
                >
                    <ChevronLeft size={18} />
                    <span>Back</span>
                </button>
            </div>

            {/* Hero Section */}
            <section className="pb-20 pt-10 text-center relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-50/50 rounded-full blur-[120px] -z-10"></div>
                <div className="container max-w-4xl px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold mb-6 uppercase tracking-[0.2em] shadow-sm border border-indigo-100/50">
                            Our Story
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 text-slate-900 font-outfit leading-tight tracking-tight">
                            Bridging the Gap with <br/>
                            <span className="gradient-text">Human-Centric AI</span>
                        </h1>
                        <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto mb-12">
                            SignBridge AI was born out of a simple realization: while technology has advanced 
                            rapidly, communication for the deaf community has often been left behind. 
                            We're here to change that.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-20 bg-slate-50/50 border-y border-slate-100">
                <div className="container max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <div className="flex gap-6 items-start">
                                <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-indigo-200">
                                    <Target size={28} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-3 font-outfit">Our Mission</h3>
                                    <p className="text-slate-500 leading-relaxed text-sm md:text-base">
                                        To empower the deaf and hard-of-hearing community by providing intuitive, 
                                        real-time AI tools that translate sign language into speech and text, 
                                        fostering independence and equality in every conversation.
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-6 items-start">
                                <div className="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-emerald-100">
                                    <Eye size={28} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-3 font-outfit">Our Vision</h3>
                                    <p className="text-slate-500 leading-relaxed text-sm md:text-base">
                                        A world where communication barriers no longer exist; where every 
                                        sign is understood by everyone, everywhere, instantly.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="relative group">
                            <div className="absolute inset-0 bg-indigo-600/5 rounded-[40px] rotate-3 scale-105 group-hover:rotate-1 transition-transform"></div>
                            <img 
                                src="/Users/sail01/.gemini/antigravity/brain/9f61f132-77e7-4bd7-b919-1c6515c8cc3f/about_hero_illustration_1775016234013.png" 
                                alt="Collaborative AI" 
                                className="relative rounded-[40px] shadow-2xl border border-white"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24">
                <div className="container max-w-6xl text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-16 font-outfit">Values that Drive Us</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((v, i) => (
                            <motion.div 
                                key={i}
                                whileHover={{ y: -10 }}
                                className="bg-white p-10 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300"
                            >
                                <div className="w-16 h-16 mx-auto mb-8 rounded-2xl flex items-center justify-center" style={{ backgroundColor: v.bg, color: v.color }}>
                                    <v.icon size={32} />
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 mb-4 font-outfit">{v.title}</h4>
                                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline / Milestones */}
            <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="container max-w-4xl relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold mb-20 text-center font-outfit text-white">Our Journey</h2>
                    <div className="space-y-12">
                        {milestones.map((m, i) => (
                            <div key={i} className="flex gap-8 items-start group">
                                <div className="text-3xl font-black text-indigo-500 font-outfit opacity-40 group-hover:opacity-100 transition-opacity pt-1">{m.year}</div>
                                <div className="h-px bg-white/10 flex-grow mt-6"></div>
                                <div className="max-w-md">
                                    <h4 className="text-xl font-bold mb-2 text-white">{m.title}</h4>
                                    <p className="text-slate-400 text-sm leading-relaxed">{m.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-24 text-center">
                <div className="container max-w-2xl px-6">
                    <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-10">
                        <MessageSquare size={32} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-outfit">Join Our Mission</h2>
                    <p className="text-slate-500 mb-10 leading-relaxed">
                        We are just getting started. If you're passionate about accessibility and AI, 
                        lets transform communication together.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="btn btn-primary px-10 py-4 shadow-lg shadow-indigo-100 font-bold" onClick={() => navigate('/support')}>
                            Contact Us
                        </button>
                        <button className="btn btn-secondary px-10 py-4 bg-white border-slate-200 font-bold" onClick={() => navigate('/support')}>
                            Join Community
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutView;
