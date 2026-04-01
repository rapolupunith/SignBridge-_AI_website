import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users,
    ArrowLeft,
    Plus,
    Heart,
    MessageCircle,
    Search,
    X,
    Send,
    Loader2,
    TrendingUp,
    BookOpen,
    Lightbulb,
    HelpCircle,
    Star,
    ChevronDown,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getSession } from './api';

const API_BASE = 'http://localhost:5001';

const CATEGORIES = ['All', 'Tips', 'Story', 'Question', 'Resource', 'General'];

const CATEGORY_META = {
    Tips: { color: '#0EA5E9', bg: '#F0F9FF', icon: Lightbulb },
    Story: { color: '#EC4899', bg: '#FCE7F3', icon: Star },
    Question: { color: '#F59E0B', bg: '#FEF3C7', icon: HelpCircle },
    Resource: { color: '#22C55E', bg: '#DCFCE7', icon: BookOpen },
    General: { color: '#6366F1', bg: '#EEF2FF', icon: TrendingUp },
};

const getCategoryMeta = (cat) =>
    CATEGORY_META[cat] || { color: '#6366F1', bg: '#EEF2FF', icon: TrendingUp };

/* ── Create Post Modal ── */
const CreatePostModal = ({ onClose, onCreated, session }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [category, setCategory] = useState('General');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() || !content.trim()) return;
        setLoading(true);
        setError('');

        try {
            const res = await fetch(`${API_BASE}/posts/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: title.trim(),
                    content: content.trim(),
                    category,
                    user_name: session?.full_name || 'Anonymous',
                    user_id: session?.user_id || null,
                }),
            });
            if (!res.ok) throw new Error('Failed to create post');
            const newPost = await res.json();
            onCreated(newPost);
            onClose();
        } catch (err) {
            setError('Could not create post. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
                position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.50)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 999, padding: '20px',
            }}
        >
            <motion.div
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.92, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 30 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                style={{
                    background: 'white', borderRadius: '28px', padding: '40px',
                    width: '100%', maxWidth: '560px', boxShadow: '0 24px 80px rgba(0,0,0,0.18)',
                }}
            >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
                    <div>
                        <h2 style={{ fontSize: '24px', margin: 0, fontFamily: 'Outfit, sans-serif' }}>Share with Community</h2>
                        <p style={{ color: '#64748B', fontSize: '14px', marginTop: '4px' }}>Your story could inspire someone today</p>
                    </div>
                    <button
                        onClick={onClose}
                        style={{ background: '#F1F5F9', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748B' }}
                    >
                        <X size={18} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Category */}
                    <div className="detail-item" style={{ marginBottom: '16px' }}>
                        <label>Category</label>
                        <div style={{ position: 'relative' }}>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                style={{
                                    width: '100%', padding: '14px 18px', borderRadius: '12px',
                                    border: '1.5px solid #E2E8F0', fontFamily: 'inherit', fontSize: '15px',
                                    appearance: 'none', outline: 'none', cursor: 'pointer', background: 'white',
                                }}
                            >
                                {CATEGORIES.filter(c => c !== 'All').map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                            <ChevronDown size={16} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8', pointerEvents: 'none' }} />
                        </div>
                    </div>

                    {/* Title */}
                    <div className="detail-item" style={{ marginBottom: '16px' }}>
                        <label>Title</label>
                        <input
                            type="text"
                            placeholder="Give your post a title..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    {/* Content */}
                    <div className="detail-item" style={{ marginBottom: '20px' }}>
                        <label>What's on your mind?</label>
                        <textarea
                            style={{
                                width: '100%', padding: '14px 18px', borderRadius: '12px',
                                border: '1.5px solid #E2E8F0', height: '130px', fontFamily: 'inherit',
                                fontSize: '15px', resize: 'vertical', outline: 'none', lineHeight: '1.6',
                            }}
                            placeholder="Share your experience, tip, or question..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <div className="api-error-msg" style={{ marginBottom: '12px' }}>{error}</div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', gap: '8px' }}
                        disabled={loading}
                    >
                        {loading ? <Loader2 size={18} className="spin" style={{ animation: 'spin 1s linear infinite' }} /> : <Send size={18} />}
                        {loading ? 'Posting...' : 'Post to Community'}
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
};

/* ── Post Card ── */
const PostCard = ({ post, index }) => {
    const [liked, setLiked] = useState(false);
    const [likes, setLikes] = useState(post.likes_count || 0);
    const [expanded, setExpanded] = useState(false);
    const meta = getCategoryMeta(post.category);
    const CategoryIcon = meta.icon;

    const handleLike = async () => {
        const next = !liked;
        setLiked(next);
        setLikes((l) => (next ? l + 1 : l - 1));
        try {
            await fetch(`${API_BASE}/posts/${post.id}/like`, { method: 'POST' });
        } catch (_) {
            // revert on failure
            setLiked(!next);
            setLikes((l) => (next ? l - 1 : l + 1));
        }
    };

    return (
        <motion.div
            className="post-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(0,0,0,0.10)' }}
            style={{ display: 'flex', flexDirection: 'column', gap: 0 }}
        >
            {/* Post Header */}
            <div className="post-header">
                <div className="user-avatar-mini">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.user_name}`} alt="User" />
                </div>
                <div className="user-meta">
                    <span className="user-name">{post.user_name || 'Community Member'}</span>
                    <span className="post-date">{new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <span
                    className="post-category-tag"
                    style={{ background: meta.bg, color: meta.color, display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                    <CategoryIcon size={10} />
                    {post.category}
                </span>
            </div>

            {/* Content */}
            <h3 className="post-title" style={{ fontSize: '18px', lineHeight: '1.4' }}>{post.title}</h3>
            <p
                className="post-content"
                style={{
                    WebkitLineClamp: expanded ? 'unset' : 3,
                    lineClamp: expanded ? 'unset' : 3,
                    overflow: expanded ? 'visible' : 'hidden',
                }}
            >
                {post.content}
            </p>

            {/* Footer */}
            <div className="post-footer">
                <button
                    onClick={handleLike}
                    style={{
                        background: liked ? '#FEF2F2' : 'none', border: 'none', display: 'flex',
                        alignItems: 'center', gap: '6px', cursor: 'pointer', padding: '6px 12px',
                        borderRadius: '20px', transition: 'all 0.2s', color: liked ? '#EF4444' : '#64748B',
                        fontWeight: '600', fontSize: '14px',
                    }}
                >
                    <Heart size={16} fill={liked ? '#EF4444' : 'none'} />
                    {likes}
                </button>
                <button className="btn-read-more" onClick={() => setExpanded((v) => !v)}>
                    {expanded ? 'Show Less' : 'Read More'}
                </button>
            </div>
        </motion.div>
    );
};

/* ── Main View ── */
const CommunitySupportView = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [showCreate, setShowCreate] = useState(false);
    const session = getSession();

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await fetch(`${API_BASE}/posts/`);
                const data = await res.json();
                setPosts(data);
            } catch (err) {
                console.error('Failed to fetch posts:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    const handleCreated = (newPost) => {
        setPosts((prev) => [newPost, ...prev]);
    };

    const filtered = posts.filter((p) => {
        const matchCat = activeCategory === 'All' || p.category === activeCategory;
        const q = search.toLowerCase();
        const matchSearch = !q || p.title?.toLowerCase().includes(q) || p.content?.toLowerCase().includes(q) || p.user_name?.toLowerCase().includes(q);
        return matchCat && matchSearch;
    });

    return (
        <div className="settings-page-container">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ maxWidth: '1100px', margin: '0 auto' }}
                >
                    {/* Page Header */}
                    <div className="settings-header" style={{ alignItems: 'flex-start' }}>
                        <div className="settings-title-group">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                <div
                                    className="card-icon"
                                    style={{ backgroundColor: '#DCFCE7', color: '#22C55E', width: '40px', height: '40px', margin: 0, borderRadius: '10px' }}
                                >
                                    <Users size={20} />
                                </div>
                                <h1 style={{ margin: 0, fontSize: '28px' }}>Community Support</h1>
                            </div>
                            <p style={{ margin: 0 }}>Share experiences and learn from a global community of sign language users.</p>
                        </div>
                        <Link to="/" className="settings-back-btn" style={{ flexShrink: 0 }}>
                            <ArrowLeft size={18} /> Back to Home
                        </Link>
                    </div>

                    {/* Search + Create */}
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '28px', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, position: 'relative', minWidth: '220px' }}>
                            <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                            <input
                                type="text"
                                placeholder="Search posts..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{
                                    width: '100%', padding: '14px 18px 14px 46px', borderRadius: '14px',
                                    border: '1.5px solid #E2E8F0', fontFamily: 'inherit', fontSize: '15px',
                                    outline: 'none', boxSizing: 'border-box',
                                }}
                            />
                        </div>
                        <button
                            className="btn btn-primary"
                            style={{ flexShrink: 0, gap: '8px', display: 'flex', alignItems: 'center' }}
                            onClick={() => setShowCreate(true)}
                        >
                            <Plus size={18} /> New Post
                        </button>
                    </div>

                    {/* Category Filters */}
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '32px', flexWrap: 'wrap' }}>
                        {CATEGORIES.map((cat) => {
                            const meta = cat === 'All' ? { color: '#6366F1', bg: '#EEF2FF' } : getCategoryMeta(cat);
                            const isActive = activeCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    style={{
                                        padding: '8px 18px', borderRadius: '100px', border: 'none',
                                        cursor: 'pointer', fontWeight: '700', fontSize: '13px',
                                        fontFamily: 'inherit', transition: 'all 0.2s',
                                        background: isActive ? meta.color : '#F1F5F9',
                                        color: isActive ? 'white' : '#64748B',
                                        boxShadow: isActive ? `0 4px 12px ${meta.color}44` : 'none',
                                    }}
                                >
                                    {cat}
                                </button>
                            );
                        })}
                    </div>

                    {/* Stats Banner */}
                    <div style={{
                        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px',
                        marginBottom: '40px',
                    }}>
                        {[
                            { label: 'Community Members', value: '10k+', icon: Users, color: '#6366F1', bg: '#EEF2FF' },
                            { label: 'Posts Shared', value: posts.length, icon: MessageCircle, color: '#22C55E', bg: '#DCFCE7' },
                            { label: 'Active Today', value: '200+', icon: TrendingUp, color: '#EC4899', bg: '#FCE7F3' },
                        ].map((stat) => {
                            const Icon = stat.icon;
                            return (
                                <div key={stat.label} style={{
                                    background: 'white', borderRadius: '18px', padding: '20px 24px',
                                    border: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', gap: '16px',
                                    boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
                                }}>
                                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: stat.bg, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <Icon size={22} />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '22px', fontWeight: '800', fontFamily: 'Outfit, sans-serif', color: '#0F172A' }}>{stat.value}</div>
                                        <div style={{ fontSize: '13px', color: '#64748B' }}>{stat.label}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Posts Grid */}
                    {loading ? (
                        <div className="posts-grid">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="post-card skeleton" style={{ height: '240px' }} />
                            ))}
                        </div>
                    ) : filtered.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{ textAlign: 'center', padding: '80px 20px', color: '#94A3B8' }}
                        >
                            <MessageCircle size={48} style={{ margin: '0 auto 16px', display: 'block', opacity: 0.4 }} />
                            <p style={{ fontSize: '18px', fontWeight: '600' }}>No posts found</p>
                            <p style={{ fontSize: '14px', marginTop: '8px' }}>Be the first to share something with the community!</p>
                            <button
                                className="btn btn-primary"
                                style={{ marginTop: '24px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                                onClick={() => setShowCreate(true)}
                            >
                                <Plus size={18} /> Create First Post
                            </button>
                        </motion.div>
                    ) : (
                        <div className="posts-grid">
                            {filtered.map((post, idx) => (
                                <PostCard key={post.id} post={post} index={idx} />
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Create Post Modal */}
            <AnimatePresence>
                {showCreate && (
                    <CreatePostModal
                        onClose={() => setShowCreate(false)}
                        onCreated={handleCreated}
                        session={session}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default CommunitySupportView;
