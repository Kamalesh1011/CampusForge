import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, Search, Heart, MessageCircle, Bookmark,
    Plus, Filter, Share2, ChevronRight, TrendingUp,
    GraduationCap, Lightbulb, Trophy, Zap
} from 'lucide-react';
import Header from '../components/Header';
import useStore from '../store/useStore';

const CATEGORIES = ['All', 'Hackathon', 'Design', 'Research', 'Music', 'Projects', 'Tips'];

export default function Community() {
    const { communityPosts, likePost, toggleSavePost } = useStore();
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQ, setSearchQ] = useState('');

    const filtered = communityPosts.filter(p => {
        const matchCat = activeCategory === 'All' || p.category === activeCategory;
        const matchSearch = !searchQ || p.title.toLowerCase().includes(searchQ.toLowerCase());
        return matchCat && matchSearch;
    });

    const TRENDING_CLUBS = [
        { name: 'TechForge Club', college: 'IIT Bombay', members: '1.2K', emoji: '⚡' },
        { name: 'Design Collective', college: 'NID Ahmedabad', members: '890', emoji: '🎨' },
        { name: 'AI Research Society', college: 'IISc Bangalore', members: '650', emoji: '🤖' },
        { name: 'Music Guild', college: 'Manipal', members: '2.1K', emoji: '🎵' },
    ];

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header title="Campus Hub" subtitle="Connect, share and collaborate with students across India" />

            <div className="page-content" style={{ display: 'flex', gap: 20 }}>

                {/* ── Main Feed ── */}
                <div style={{ flex: 1, minWidth: 0 }}>

                    {/* Search + New Post */}
                    <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <Search size={14} style={{ position: 'absolute', top: '50%', left: 12, transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                value={searchQ}
                                onChange={e => setSearchQ(e.target.value)}
                                placeholder="Search campus discussions..."
                                style={{
                                    width: '100%', padding: '10px 14px 10px 36px',
                                    borderRadius: 12, border: '1px solid rgba(139,92,246,0.2)',
                                    background: 'rgba(255,255,255,0.04)', color: 'var(--text-primary)',
                                    fontSize: 13, outline: 'none',
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                                onBlur={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.2)'}
                            />
                        </div>
                        <button className="btn btn-primary" style={{ gap: 6, padding: '10px 18px' }}>
                            <Plus size={14} /> Post
                        </button>
                    </div>

                    {/* Category Tabs */}
                    <div style={{ display: 'flex', gap: 6, marginBottom: 18, flexWrap: 'wrap' }}>
                        {CATEGORIES.map(cat => (
                            <motion.button
                                key={cat}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setActiveCategory(cat)}
                                style={{
                                    padding: '6px 14px', borderRadius: 100, cursor: 'pointer',
                                    background: activeCategory === cat ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.04)',
                                    border: `1px solid ${activeCategory === cat ? 'rgba(139,92,246,0.4)' : 'var(--border-faint)'}`,
                                    color: activeCategory === cat ? '#c4b5fd' : 'var(--text-muted)',
                                    fontSize: 12, fontWeight: 600, transition: 'all 0.18s',
                                }}
                            >
                                {cat}
                            </motion.button>
                        ))}
                    </div>

                    {/* Posts */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <AnimatePresence>
                            {filtered.map((post, i) => (
                                <motion.div
                                    key={post.id}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="card card-p"
                                    whileHover={{ y: -2 }}
                                >
                                    {/* Author Row */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                                        <div style={{
                                            width: 38, height: 38, borderRadius: 10,
                                            background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(99,102,241,0.15))',
                                            border: '1px solid rgba(139,92,246,0.2)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: 18, flexShrink: 0,
                                        }}>{post.avatar}</div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{post.author}</div>
                                            <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 1 }}>
                                                <GraduationCap size={10} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
                                                {post.college}
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <span className="badge badge-saffron" style={{ fontSize: 9.5 }}>{post.category}</span>
                                            <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{post.time}</span>
                                        </div>
                                    </div>

                                    {/* Title */}
                                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8, lineHeight: 1.5 }}>
                                        {post.title}
                                    </div>

                                    {/* Tags */}
                                    <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
                                        {post.tags?.map(tag => (
                                            <span key={tag} className="badge badge-muted" style={{ fontSize: 9.5 }}>#{tag}</span>
                                        ))}
                                    </div>

                                    {/* Actions */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingTop: 10, borderTop: '1px solid var(--border-faint)' }}>
                                        <motion.button
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => likePost(post.id)}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: 5,
                                                background: 'none', border: 'none', cursor: 'pointer',
                                                color: 'var(--text-muted)', fontSize: 12, fontWeight: 600,
                                            }}
                                        >
                                            <Heart size={14} style={{ color: '#ec4899' }} />
                                            {post.likes}
                                        </motion.button>
                                        <button style={{
                                            display: 'flex', alignItems: 'center', gap: 5,
                                            background: 'none', border: 'none', cursor: 'pointer',
                                            color: 'var(--text-muted)', fontSize: 12, fontWeight: 600,
                                        }}>
                                            <MessageCircle size={14} />
                                            {post.replies}
                                        </button>
                                        <motion.button
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => toggleSavePost(post.id)}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: 5,
                                                background: 'none', border: 'none', cursor: 'pointer',
                                                color: post.saved ? '#8b5cf6' : 'var(--text-muted)',
                                                fontSize: 11, fontWeight: 600, marginLeft: 'auto',
                                            }}
                                        >
                                            <Bookmark size={14} fill={post.saved ? '#8b5cf6' : 'none'} />
                                            {post.saved ? 'Saved' : 'Save'}
                                        </motion.button>
                                        <button style={{
                                            display: 'flex', alignItems: 'center', gap: 5,
                                            background: 'none', border: 'none', cursor: 'pointer',
                                            color: 'var(--text-muted)', fontSize: 11, fontWeight: 600,
                                        }}>
                                            <Share2 size={14} /> Share
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {filtered.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--text-muted)' }}>
                                <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
                                <div style={{ fontWeight: 600 }}>No posts found</div>
                                <div style={{ fontSize: 12, marginTop: 6 }}>Try a different category or search term</div>
                            </div>
                        )}
                    </div>
                </div>

                {/* ── Right Sidebar ── */}
                <div style={{ flex: '0 0 260px', display: 'flex', flexDirection: 'column', gap: 14 }}>

                    {/* Stats */}
                    <div className="card card-p">
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: 6,
                            padding: '10px 12px', borderRadius: 10,
                            background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(99,102,241,0.06))',
                            border: '1px solid rgba(139,92,246,0.15)',
                            marginBottom: 12,
                        }}>
                            <TrendingUp size={14} style={{ color: '#a78bfa' }} />
                            <div>
                                <div style={{ fontSize: 10, fontWeight: 700, color: '#c4b5fd' }}>CAMPUS HUB LIVE</div>
                                <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>1.8L students online</div>
                            </div>
                            <span className="dot-live" style={{ marginLeft: 'auto' }} />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                            {[
                                { label: 'Posts Today', value: '2.4K', icon: Lightbulb, color: '#8b5cf6' },
                                { label: 'Projects', value: '890', icon: Zap, color: '#6366f1' },
                                { label: 'Clubs Active', value: '1.2K', icon: Users, color: '#10b981' },
                                { label: 'Winners', value: '142', icon: Trophy, color: '#f59e0b' },
                            ].map(s => (
                                <div key={s.label} style={{
                                    padding: '10px', borderRadius: 9,
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid var(--border-faint)',
                                    textAlign: 'center',
                                }}>
                                    <s.icon size={14} style={{ color: s.color, margin: '0 auto 5px' }} />
                                    <div style={{ fontSize: 14, fontWeight: 800, color: s.color }}>{s.value}</div>
                                    <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Trending Clubs */}
                    <div className="card card-p">
                        <div className="flex-between" style={{ marginBottom: 12 }}>
                            <div className="section-title">Trending Clubs</div>
                            <TrendingUp size={14} style={{ color: '#8b5cf6' }} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {TRENDING_CLUBS.map(club => (
                                <motion.div key={club.name} whileHover={{ x: 3 }} style={{
                                    display: 'flex', alignItems: 'center', gap: 10,
                                    padding: '9px 10px', borderRadius: 9,
                                    background: 'rgba(255,255,255,0.025)',
                                    border: '1px solid var(--border-faint)', cursor: 'pointer',
                                }}>
                                    <span style={{ fontSize: 18 }}>{club.emoji}</span>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-primary)' }} className="truncate">{club.name}</div>
                                        <div style={{ fontSize: 9.5, color: 'var(--text-muted)' }}>{club.college}</div>
                                    </div>
                                    <span style={{ fontSize: 10, color: '#8b5cf6', fontWeight: 700 }}>{club.members}</span>
                                </motion.div>
                            ))}
                        </div>
                        <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 10, fontSize: 11 }}>
                            Explore All Clubs <ChevronRight size={11} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
