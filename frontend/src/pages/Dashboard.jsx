import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, ArrowUpRight, ArrowRight,
    Mic, Palette, Zap,
    Sparkles, Bot, ChevronRight,
    Shield, Target, BarChart3, Package,
    GraduationCap, CalendarDays, Trophy, Code2
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import useStore from '../store/useStore';

const areaData = [
    { month: 'Sep', projects: 120, events: 18, apps: 5 },
    { month: 'Oct', projects: 240, events: 28, apps: 14 },
    { month: 'Nov', projects: 390, events: 42, apps: 23 },
    { month: 'Dec', projects: 510, events: 55, apps: 38 },
    { month: 'Jan', projects: 680, events: 72, apps: 54 },
    { month: 'Feb', projects: 940, events: 96, apps: 78 },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div style={{
            background: '#080c1a', border: '1px solid rgba(139,92,246,0.15)',
            borderRadius: 12, padding: '10px 14px', fontSize: 11,
            boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
        }}>
            <div style={{ color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600 }}>{label}</div>
            {payload.map(p => (
                <div key={p.name} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 3 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{p.name}:</span>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{p.value}</span>
                </div>
            ))}
        </div>
    );
};

const STATS = [
    { key: 'students', value: '1.8L+', label: 'Students on Platform', delta: '+12K', up: true, icon: GraduationCap, color: '#8b5cf6', glow: 'rgba(139,92,246,0.2)' },
    { key: 'projects', value: '42K+', label: 'AI Projects Created', delta: '+3.2K', up: true, icon: Sparkles, color: '#6366f1', glow: 'rgba(99,102,241,0.2)' },
    { key: 'events', value: '1,200+', label: 'Events AI-Powered', delta: '+180', up: true, icon: CalendarDays, color: '#10b981', glow: 'rgba(16,185,129,0.2)' },
    { key: 'clubs', value: '8,500+', label: 'Clubs Using AI', delta: '+640', up: true, icon: Users, color: '#f59e0b', glow: 'rgba(245,158,11,0.2)' },
];

const QUICK_ACTIONS = [
    { icon: Palette, label: 'Create Poster', sub: 'AI Design', color: '#8b5cf6', path: '/vibe', featured: true },
    { icon: Bot, label: 'Build Chatbot', sub: 'No-Code', color: '#6366f1', path: '/appmaker' },
    { icon: Code2, label: 'AI Coding', sub: 'Any Language', color: '#a78bfa', path: '/code' },
    { icon: CalendarDays, label: 'Find Events', sub: '1200+ Events', color: '#10b981', path: '/events' },
    { icon: Mic, label: 'Voice AI', sub: 'Ask Anything', color: '#0ea5e9', path: '/voice' },
    { icon: Users, label: 'Campus Hub', sub: 'Collaborate', color: '#ec4899', path: '/community' },
];

export default function Dashboard() {
    const { stats, campusEvents, communityPosts, aiProjects, user } = useStore();
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        const h = new Date().getHours();
        setGreeting(h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening');
    }, []);

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header title="Campus Mission Control" subtitle="Your AI-powered student dashboard" />

            <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>

                {/* ── Hero Banner ──────────────────────────────────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{
                        background: 'linear-gradient(135deg, rgba(139,92,246,0.12) 0%, rgba(99,102,241,0.09) 50%, rgba(16,185,129,0.05) 100%)',
                        border: '1px solid rgba(139,92,246,0.2)',
                        borderRadius: 20,
                        padding: '26px 28px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 24,
                        position: 'relative',
                        overflow: 'hidden',
                    }}
                >
                    {/* BG orbs */}
                    <div style={{
                        position: 'absolute', top: -60, right: -60,
                        width: 220, height: 220, borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(139,92,246,0.1), transparent)',
                        pointerEvents: 'none',
                    }} />
                    <div style={{
                        position: 'absolute', bottom: -40, left: '40%',
                        width: 180, height: 180, borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(99,102,241,0.07), transparent)',
                        pointerEvents: 'none',
                    }} />

                    {/* Left: Greeting */}
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <div style={{ fontSize: 12, color: '#a78bfa', fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span>👋</span>
                            <span>{greeting}, {user.name.split(' ')[0]}</span>
                            <span style={{ fontSize: 10, background: 'rgba(139,92,246,0.15)', padding: '2px 8px', borderRadius: 100, border: '1px solid rgba(139,92,246,0.25)' }}>
                                {user.year} · {user.club}
                            </span>
                        </div>
                        <h1 style={{
                            fontSize: 26, fontWeight: 900,
                            fontFamily: 'var(--font-display)',
                            color: 'var(--text-primary)',
                            letterSpacing: -0.8,
                            lineHeight: 1.2,
                        }}>
                            Create. Collaborate.{' '}
                            <span className="text-grad-saffron">Publish.</span>
                        </h1>
                        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.7, maxWidth: 480 }}>
                            {user.collegeName} · {user.department}
                            <br />
                            AI-powered creation platform — posters, apps, code, and more.
                        </p>
                        <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
                            <motion.a
                                href="/vibe"
                                whileHover={{ scale: 1.03, y: -1 }}
                                whileTap={{ scale: 0.97 }}
                                className="btn btn-primary"
                                style={{ fontSize: 12.5, padding: '9px 18px', textDecoration: 'none' }}
                            >
                                <Palette size={13} /> Creative Studio
                            </motion.a>
                            <motion.a
                                href="/appmaker"
                                whileHover={{ scale: 1.03, y: -1 }}
                                whileTap={{ scale: 0.97 }}
                                className="btn btn-secondary"
                                style={{ fontSize: 12.5, padding: '9px 16px', textDecoration: 'none' }}
                            >
                                <Zap size={13} /> Build App
                            </motion.a>
                            <motion.a
                                href="/voice"
                                whileHover={{ scale: 1.03, y: -1 }}
                                whileTap={{ scale: 0.97 }}
                                className="btn btn-secondary"
                                style={{ fontSize: 12.5, padding: '9px 16px', textDecoration: 'none' }}
                            >
                                <Mic size={13} /> Voice AI
                            </motion.a>
                        </div>
                    </div>

                    {/* Right: KPIs */}
                    <div style={{ display: 'flex', gap: 10, flexShrink: 0, position: 'relative', zIndex: 1 }}>
                        {[
                            { label: 'AI Credits', value: '850', color: '#8b5cf6', icon: Zap },
                            { label: 'Projects', value: '12', color: '#6366f1', icon: Sparkles },
                            { label: 'Club', value: 'TechForge', color: '#10b981', icon: Target },
                        ].map(({ label, value, color, icon: Icon }) => (
                            <div key={label} style={{
                                textAlign: 'center', padding: '14px 16px',
                                background: 'rgba(255,255,255,0.04)',
                                borderRadius: 14, border: '1px solid rgba(255,255,255,0.08)',
                                minWidth: 80,
                            }}>
                                <Icon size={14} style={{ color, margin: '0 auto 6px' }} />
                                <div style={{ fontSize: 14, fontWeight: 800, color, fontFamily: 'var(--font-display)' }}>{value}</div>
                                <div style={{ fontSize: 9.5, color: 'var(--text-muted)', marginTop: 3, fontWeight: 600 }}>{label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* ── Stats Row ────────────────────────────────────────── */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
                    {STATS.map((s, i) => (
                        <motion.div
                            key={s.key}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.07, duration: 0.45 }}
                            className="stat-card"
                            style={{ position: 'relative', overflow: 'hidden' }}
                        >
                            <div style={{
                                position: 'absolute', top: 0, left: 0, right: 0,
                                height: 2,
                                background: `linear-gradient(90deg, ${s.color}, transparent)`,
                            }} />
                            <div style={{
                                position: 'absolute', top: -20, right: -20,
                                width: 80, height: 80, borderRadius: '50%',
                                background: `radial-gradient(circle, ${s.glow}, transparent)`,
                                pointerEvents: 'none',
                            }} />
                            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', position: 'relative' }}>
                                <div>
                                    <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                                    <div className="stat-label">{s.label}</div>
                                    <div className={`stat-delta ${s.up ? 'delta-up' : 'delta-down'}`}>
                                        {s.up ? '▲' : '▼'} {s.delta} this month
                                    </div>
                                </div>
                                <div style={{
                                    width: 36, height: 36, borderRadius: 10,
                                    background: `${s.glow}`,
                                    border: `1px solid ${s.color}30`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <s.icon size={16} style={{ color: s.color }} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* ── Main Grid: Chart + AI Projects ─────────────────────────── */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 18 }}>

                    {/* Chart */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 }}
                        className="card card-p"
                    >
                        <div className="flex-between" style={{ marginBottom: 18 }}>
                            <div>
                                <div className="section-title">Platform Growth</div>
                                <div className="section-subtitle">AI Projects · Events · Apps built</div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                <span className="dot-live" />
                                <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--emerald-400)' }}>Live</span>
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={190}>
                            <AreaChart data={areaData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gProj" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gEvt" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gApp" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                                <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey="projects" name="AI Projects" stroke="#8b5cf6" fill="url(#gProj)" strokeWidth={2} dot={false} />
                                <Area type="monotone" dataKey="events" name="Events" stroke="#6366f1" fill="url(#gEvt)" strokeWidth={2} dot={false} />
                                <Area type="monotone" dataKey="apps" name="Apps Built" stroke="#10b981" fill="url(#gApp)" strokeWidth={2} dot={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                        <div style={{ display: 'flex', gap: 16, marginTop: 10 }}>
                            {[['#8b5cf6', 'AI Projects'], ['#6366f1', 'Events'], ['#10b981', 'Apps']].map(([c, l]) => (
                                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                                    <div style={{ width: 10, height: 3, borderRadius: 2, background: c }} />
                                    <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>{l}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* My AI Projects */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.42 }}
                        className="card card-p"
                    >
                        <div className="flex-between" style={{ marginBottom: 16 }}>
                            <div className="section-title">My AI Projects</div>
                            <button className="btn btn-ghost" style={{ fontSize: 10.5, padding: '4px 8px' }}>
                                View All <ArrowRight size={10} />
                            </button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {aiProjects.map(proj => (
                                <motion.div
                                    key={proj.id}
                                    whileHover={{ x: 3 }}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 12,
                                        padding: '11px 13px', borderRadius: 12,
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid var(--border-faint)',
                                        cursor: 'pointer',
                                    }}
                                >
                                    <div style={{
                                        width: 36, height: 36, borderRadius: 10,
                                        background: 'rgba(255,255,255,0.05)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: 18, flexShrink: 0,
                                    }}>
                                        {proj.icon}
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)' }} className="truncate">{proj.name}</div>
                                        <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 1 }}>{proj.type} · {proj.runs} runs</div>
                                    </div>
                                    <span style={{
                                        fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 100,
                                        background: `${proj.color}18`, color: proj.color, border: `1px solid ${proj.color}30`,
                                    }}>{proj.status}</span>
                                </motion.div>
                            ))}
                        </div>
                        <a href="/appmaker" style={{ textDecoration: 'none' }}>
                            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: 12, fontSize: 12 }}>
                                + Create New Project
                            </button>
                        </a>
                    </motion.div>
                </div>

                {/* ── Quick Actions ────────────────────────────────────── */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <div className="flex-between" style={{ marginBottom: 14 }}>
                        <div className="section-title">Quick Actions</div>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Powered by Generative AI</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 }}>
                        {QUICK_ACTIONS.map((action, i) => (
                            <motion.a
                                key={action.label}
                                href={action.path}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + i * 0.06 }}
                                whileHover={{ y: -4, scale: 1.02 }}
                                whileTap={{ scale: 0.97 }}
                                style={{
                                    background: action.featured
                                        ? `linear-gradient(135deg, ${action.color}18, ${action.color}08)`
                                        : 'rgba(255,255,255,0.03)',
                                    border: `1px solid ${action.featured ? action.color + '30' : 'var(--border-faint)'}`,
                                    borderRadius: 14,
                                    padding: '16px 12px',
                                    cursor: 'pointer', textAlign: 'center',
                                    textDecoration: 'none',
                                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                                    transition: 'all 0.2s',
                                    boxShadow: action.featured ? `0 4px 20px ${action.color}20` : 'none',
                                }}
                            >
                                <div style={{
                                    width: 40, height: 40, borderRadius: 12,
                                    background: `${action.color}20`,
                                    border: `1px solid ${action.color}30`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <action.icon size={18} style={{ color: action.color }} />
                                </div>
                                <div>
                                    <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>{action.label}</div>
                                    <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{action.sub}</div>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                </motion.div>

                {/* ── Bottom Grid: Projects + Events + Community ─────── */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18 }}>

                    {/* AI Highlights */}
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="card card-p">
                        <div className="flex-between" style={{ marginBottom: 14 }}>
                            <div>
                                <div className="section-title">Active AI Projects</div>
                                <div className="section-subtitle">3 running now</div>
                            </div>
                            <span className="badge badge-green"><span className="dot-live" /> Live</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {aiProjects.map(proj => (
                                <motion.div key={proj.id} whileHover={{ x: 3 }} style={{
                                    display: 'flex', alignItems: 'center', gap: 10,
                                    padding: '9px 11px', borderRadius: 10,
                                    background: 'rgba(255,255,255,0.025)',
                                    border: '1px solid var(--border-faint)', cursor: 'pointer',
                                }}>
                                    <span style={{ fontSize: 18 }}>{proj.icon}</span>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }} className="truncate">{proj.name}</div>
                                        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{proj.runs} uses today</div>
                                    </div>
                                    <span style={{
                                        fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 100,
                                        background: `${proj.color}18`, color: proj.color, border: `1px solid ${proj.color}30`,
                                    }}>{proj.status}</span>
                                </motion.div>
                            ))}
                        </div>
                        <a href="/agents" style={{ textDecoration: 'none' }}>
                            <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 10, fontSize: 11 }}>
                                View All Projects <ChevronRight size={11} />
                            </button>
                        </a>
                    </motion.div>

                    {/* Featured Campus Events */}
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="card card-p">
                        <div className="flex-between" style={{ marginBottom: 14 }}>
                            <div className="section-title">Campus Events</div>
                            <span className="badge badge-saffron">🎯 For You</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                            {campusEvents.slice(0, 3).map(evt => (
                                <motion.div key={evt.id} whileHover={{ x: 3 }} style={{
                                    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
                                    borderRadius: 10, background: 'rgba(255,255,255,0.025)',
                                    border: '1px solid var(--border-faint)', cursor: 'pointer',
                                }}>
                                    <span style={{ fontSize: 18 }}>{evt.icon}</span>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }} className="truncate">{evt.name}</div>
                                        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 1 }}>{evt.date} · {evt.registrations}</div>
                                    </div>
                                    <ArrowUpRight size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                                </motion.div>
                            ))}
                        </div>
                        <a href="/events" style={{ textDecoration: 'none' }}>
                            <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 10, fontSize: 11 }}>
                                All Events <ChevronRight size={11} />
                            </button>
                        </a>
                    </motion.div>

                    {/* Campus Hub */}
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="card card-p">
                        <div className="flex-between" style={{ marginBottom: 14 }}>
                            <div className="section-title">Campus Hub</div>
                            <span className="badge badge-indigo">🌐 1.8L Students</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {communityPosts.slice(0, 2).map(post => (
                                <motion.div key={post.id} whileHover={{ y: -2 }} style={{
                                    padding: '12px', borderRadius: 11,
                                    background: 'rgba(255,255,255,0.025)',
                                    border: '1px solid var(--border-faint)', cursor: 'pointer',
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 7 }}>
                                        <div style={{
                                            width: 28, height: 28, borderRadius: 8,
                                            background: 'rgba(255,255,255,0.07)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: 14,
                                        }}>{post.avatar}</div>
                                        <div>
                                            <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-primary)' }}>{post.author}</div>
                                            <div style={{ fontSize: 9.5, color: 'var(--text-muted)' }}>{post.college}</div>
                                        </div>
                                        <span className="badge badge-muted" style={{ marginLeft: 'auto', fontSize: 9 }}>{post.category}</span>
                                    </div>
                                    <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }} className="truncate">{post.title}</p>
                                    <div style={{ display: 'flex', gap: 12, marginTop: 7 }}>
                                        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>❤️ {post.likes}</span>
                                        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>💬 {post.replies}</span>
                                        <span style={{ fontSize: 10, color: 'var(--text-muted)', marginLeft: 'auto' }}>{post.time}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <a href="/community" style={{ textDecoration: 'none' }}>
                            <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 10, fontSize: 11 }}>
                                Join Campus Hub <ChevronRight size={11} />
                            </button>
                        </a>
                    </motion.div>
                </div>

            </div>
        </div>
    );
}
