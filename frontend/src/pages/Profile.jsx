import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    GraduationCap, Code2, Trophy, Star, Edit3,
    BookOpen, Users, Award, Zap, Camera, Mail
} from 'lucide-react';
import Header from '../components/Header';
import useStore from '../store/useStore';

const ACHIEVEMENTS = [
    { emoji: '🏆', name: 'Hackathon Winner', desc: 'Won HackAI 2026', color: '#f59e0b' },
    { emoji: '🎨', name: 'Creative Pioneer', desc: 'Generated 100+ campus posters', color: '#8b5cf6' },
    { emoji: '🤖', name: 'AI Builder', desc: 'Built 5 No-Code AI apps', color: '#10b981' },
    { emoji: '🌟', name: 'Community Star', desc: '500+ likes on campus posts', color: '#ec4899' },
    { emoji: '💻', name: 'Code Wizard', desc: 'Generated 1000+ lines of AI code', color: '#6366f1' },
    { emoji: '📚', name: 'Research Aide', desc: 'Used AI to summarize 50 papers', color: '#06b6d4' },
];

const AI_PORTFOLIO = [
    { name: 'TechFest 2026 Chatbot', type: 'Chatbot App', status: 'Live', emoji: '🤖', color: '#10b981', runs: 1243 },
    { name: 'Hackathon Poster Pack', type: 'Image · 20 files', status: 'Saved', emoji: '🎨', color: '#8b5cf6', runs: null },
    { name: 'Research Summary Bot', type: 'AI Tool', status: 'Active', emoji: '📚', color: '#6366f1', runs: 247 },
    { name: 'IIT TechFest Website', type: 'Code · HTML', status: 'Saved', emoji: '🌐', color: '#0ea5e9', runs: null },
];

export default function Profile() {
    const { user } = useStore();
    const [activeTab, setActiveTab] = useState('portfolio');
    const [editing, setEditing] = useState(false);

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header title="My Profile" subtitle="Your campus identity, AI portfolio & achievements" />

            <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {/* Profile Hero */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                    style={{
                        padding: '28px', borderRadius: 20,
                        background: 'linear-gradient(135deg, rgba(139,92,246,0.12), rgba(99,102,241,0.06))',
                        border: '1px solid rgba(139,92,246,0.2)',
                        display: 'flex', gap: 24, alignItems: 'flex-start',
                    }}>
                    {/* Avatar */}
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                        <div style={{
                            width: 90, height: 90, borderRadius: '50%',
                            background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 40, boxShadow: '0 0 30px rgba(139,92,246,0.4)',
                        }}>👨‍💻</div>
                        <div style={{
                            position: 'absolute', bottom: 2, right: 2, width: 22, height: 22, borderRadius: '50%',
                            background: '#8b5cf6', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', border: '2px solid #0a0f1e',
                        }}>
                            <Camera size={11} color="white" />
                        </div>
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                            <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)' }}>{user.name}</div>
                            <button onClick={() => setEditing(!editing)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                                <Edit3 size={15} />
                            </button>
                        </div>
                        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 14 }}>
                            {[
                                { emoji: '🎓', label: `${user.collegeName}` },
                                { emoji: '📚', label: `${user.department} · ${user.year}` },
                                { emoji: '🤝', label: user.club },
                                { emoji: '📧', label: user.email },
                            ].map(item => (
                                <span key={item.label} style={{ fontSize: 11.5, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
                                    {item.emoji} {item.label}
                                </span>
                            ))}
                        </div>
                        <div style={{ display: 'flex', gap: 10 }}>
                            <div style={{ padding: '10px 18px', borderRadius: 12, background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.2)', textAlign: 'center' }}>
                                <div style={{ fontSize: 20, fontWeight: 800, color: '#a78bfa' }}>12</div>
                                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>AI Projects</div>
                            </div>
                            <div style={{ padding: '10px 18px', borderRadius: 12, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', textAlign: 'center' }}>
                                <div style={{ fontSize: 20, fontWeight: 800, color: '#34d399' }}>850</div>
                                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>AI Credits</div>
                            </div>
                            <div style={{ padding: '10px 18px', borderRadius: 12, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', textAlign: 'center' }}>
                                <div style={{ fontSize: 20, fontWeight: 800, color: '#fbbf24' }}>6</div>
                                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Badges</div>
                            </div>
                            <div style={{ padding: '10px 18px', borderRadius: 12, background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', textAlign: 'center' }}>
                                <div style={{ fontSize: 20, fontWeight: 800, color: '#818cf8' }}>148</div>
                                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Likes</div>
                            </div>
                        </div>
                    </div>

                    <button className="btn btn-primary" style={{ fontSize: 12 }}>
                        <Edit3 size={12} /> Edit Profile
                    </button>
                </motion.div>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: 4 }}>
                    {['portfolio', 'achievements', 'activity'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)} style={{
                            padding: '8px 18px', borderRadius: 100, cursor: 'pointer', fontSize: 12, fontWeight: 600, textTransform: 'capitalize',
                            background: activeTab === tab ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.04)',
                            border: `1px solid ${activeTab === tab ? 'rgba(139,92,246,0.4)' : 'var(--border-faint)'}`,
                            color: activeTab === tab ? '#c4b5fd' : 'var(--text-muted)', transition: 'all 0.18s',
                        }}>{tab}</button>
                    ))}
                </div>

                {/* AI Portfolio */}
                {activeTab === 'portfolio' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                        {AI_PORTFOLIO.map((p, i) => (
                            <motion.div key={p.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                                whileHover={{ y: -2 }} className="card card-p" style={{ cursor: 'pointer' }}>
                                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 12 }}>
                                    <div style={{ width: 44, height: 44, borderRadius: 12, background: `${p.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{p.emoji}</div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 3 }}>{p.name}</div>
                                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.type}</div>
                                    </div>
                                    <span style={{
                                        fontSize: 9.5, fontWeight: 700, padding: '2px 8px', borderRadius: 100,
                                        background: p.status === 'Live' ? 'rgba(16,185,129,0.12)' : p.status === 'Active' ? 'rgba(139,92,246,0.12)' : 'rgba(100,116,139,0.12)',
                                        color: p.status === 'Live' ? '#34d399' : p.status === 'Active' ? '#a78bfa' : '#94a3b8',
                                    }}>{p.status}</span>
                                </div>
                                {p.runs && (
                                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                                        <Zap size={10} style={{ display: 'inline', marginRight: 4, color: p.color }} />{p.runs.toLocaleString()} runs
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Achievements */}
                {activeTab === 'achievements' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                        {ACHIEVEMENTS.map((a, i) => (
                            <motion.div key={a.name} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }}
                                whileHover={{ y: -2 }} className="card card-p" style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: 36, marginBottom: 10 }}>{a.emoji}</div>
                                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 5 }}>{a.name}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.desc}</div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Activity */}
                {activeTab === 'activity' && (
                    <div className="card card-p">
                        <div className="section-title" style={{ marginBottom: 14 }}>Recent Activity</div>
                        {[
                            { emoji: '🎨', action: 'Generated TechFest 2026 poster in Creative Studio', time: '2 hours ago' },
                            { emoji: '🤖', action: 'Built "Event Registration Chatbot" with No-Code App Maker', time: '1 day ago' },
                            { emoji: '📝', action: 'Posted "Using CampusForge AI for our Fest" in Campus Hub', time: '2 days ago' },
                            { emoji: '🏆', action: 'Won HackAI 2026 — submitted project via CampusForge', time: '1 week ago' },
                            { emoji: '💻', action: 'Generated Merge Sort Python code in Code Studio', time: '1 week ago' },
                        ].map((act, i) => (
                            <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--border-faint)' }}>
                                <span style={{ fontSize: 20, flexShrink: 0 }}>{act.emoji}</span>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.5 }}>{act.action}</div>
                                    <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 3 }}>{act.time}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
