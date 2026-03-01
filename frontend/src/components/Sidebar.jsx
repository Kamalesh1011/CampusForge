import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, Users, Mic2, Settings,
    ChevronLeft, ChevronRight, Sparkles, Bot,
    BookOpen, LogOut, Cpu, Package, Palette,
    Code2, Globe, Shield, Music, Video,
    GraduationCap, CalendarDays, Search, Layers
} from 'lucide-react';
import useStore from '../store/useStore';

const NAV = [
    {
        group: 'OVERVIEW',
        items: [
            { icon: LayoutDashboard, label: 'Dashboard', path: '/', key: 'home' },
            { icon: GraduationCap, label: 'My Profile', path: '/profile', key: 'profile' },
        ]
    },
    {
        group: 'CREATE',
        items: [
            { icon: Palette, label: 'Creative Studio', path: '/vibe', key: 'vibe', badge: 'AI', color: '#8b5cf6' },
            { icon: Code2, label: 'AI Code Studio', path: '/code', key: 'code', color: '#6366f1' },
            { icon: Globe, label: 'Website Builder', path: '/website', key: 'website' },
        ]
    },
    {
        group: 'BUILD',
        items: [
            { icon: Layers, label: 'No-Code App Maker', path: '/appmaker', key: 'appmaker', badge: 'NEW', color: '#a78bfa' },
            { icon: Bot, label: 'Agent Builder', path: '/agents', key: 'agents', color: '#818cf8' },
            { icon: Package, label: 'My Apps', path: '/apps', key: 'apps' },
        ]
    },
    {
        group: 'CAMPUS LIFE',
        items: [
            { icon: Users, label: 'Campus Hub', path: '/community', key: 'community' },
            { icon: CalendarDays, label: 'Events & Fests', path: '/events', key: 'events', badge: '6+' },
            { icon: Search, label: 'Project Finder', path: '/finder', key: 'finder' },
            { icon: BookOpen, label: 'Resources', path: '/resources', key: 'resources' },
        ]
    },
    {
        group: 'AI TOOLS',
        items: [
            { icon: Mic2, label: 'Voice AI', path: '/voice', key: 'voice' },
            { icon: Shield, label: 'Responsible AI', path: '/responsible', key: 'responsible' },
            { icon: Settings, label: 'Settings', path: '/settings', key: 'settings' },
        ]
    },
];

export default function Sidebar() {
    const { sidebarCollapsed, setSidebarCollapsed, user, notifications } = useStore();
    const location = useLocation();
    const unread = notifications.filter(n => !n.read).length;

    return (
        <motion.aside
            animate={{ width: sidebarCollapsed ? 64 : 260 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="sidebar"
        >
            {/* ─── Brand ─────────────────────────────────────── */}
            <div className="sidebar-logo">
                <div className="brand-mark" style={{ minWidth: 36 }}>
                    <span style={{ fontSize: 17 }}>🎓</span>
                </div>

                <AnimatePresence>
                    {!sidebarCollapsed && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.2 }}
                            style={{ overflow: 'hidden', flex: 1 }}
                        >
                            <div className="brand-name">CampusForge</div>
                            <div className="brand-sub">AI FOR CAMPUS</div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                    style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 8,
                        padding: 5,
                        cursor: 'pointer',
                        color: 'var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'all 0.2s',
                    }}
                >
                    {sidebarCollapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
                </motion.button>
            </div>

            {/* ─── AI Status Strip ───────────────────────────── */}
            <AnimatePresence>
                {!sidebarCollapsed && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            margin: '0 10px',
                            marginTop: 10,
                            padding: '8px 12px',
                            borderRadius: 10,
                            background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(99,102,241,0.06))',
                            border: '1px solid rgba(139,92,246,0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                        }}
                    >
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <Cpu size={12} style={{ color: '#a78bfa' }} />
                        </motion.div>
                        <div>
                            <div style={{ fontSize: 10, fontWeight: 700, color: '#c4b5fd', letterSpacing: 0.5 }}>AI ENGINE ONLINE</div>
                            <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 1 }}>Gemini · GPT-4o · Llama 3</div>
                        </div>
                        <div style={{ marginLeft: 'auto' }}>
                            <span className="dot-live" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ─── Navigation ────────────────────────────────── */}
            <nav className="sidebar-nav">
                {NAV.map((group) => (
                    <div key={group.group}>
                        {!sidebarCollapsed ? (
                            <div className="nav-group-label">{group.group}</div>
                        ) : (
                            <div style={{ height: 14 }} />
                        )}

                        {group.items.map((item) => {
                            const isActive = location.pathname === item.path
                                || (item.path !== '/' && location.pathname.startsWith(item.path));

                            return (
                                <Link
                                    key={item.key}
                                    to={item.path}
                                    data-tip={sidebarCollapsed ? item.label : undefined}
                                    className={`nav-item ${isActive ? 'active' : ''}`}
                                    style={{
                                        justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                                    }}
                                >
                                    <item.icon
                                        size={16}
                                        style={{
                                            flexShrink: 0,
                                            color: isActive ? (item.color || 'var(--violet-400)') : 'inherit',
                                        }}
                                    />

                                    <AnimatePresence>
                                        {!sidebarCollapsed && (
                                            <motion.span
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                style={{ flex: 1, fontSize: 13, fontWeight: 500 }}
                                            >
                                                {item.label}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>

                                    <AnimatePresence>
                                        {!sidebarCollapsed && item.badge && (
                                            <motion.span
                                                initial={{ opacity: 0, scale: 0.7 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.7 }}
                                                className={`nav-badge ${item.badge === 'AI' || item.badge === 'NEW' ? 'nb-ai' : 'nb-count'}`}
                                            >
                                                {item.badge}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>

                                    <AnimatePresence>
                                        {!sidebarCollapsed && item.key === 'community' && unread > 0 && (
                                            <motion.span
                                                initial={{ opacity: 0, scale: 0.7 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.7 }}
                                                className="nav-badge nb-saffron"
                                            >
                                                {unread}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </Link>
                            );
                        })}
                    </div>
                ))}
            </nav>

            {/* ─── Footer / User Card ────────────────────────── */}
            <div className="sidebar-footer">
                <AnimatePresence>
                    {!sidebarCollapsed && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 1fr',
                                gap: 6,
                                marginBottom: 10,
                            }}
                        >
                            {[
                                { label: 'AI Projects', value: '12', color: '#8b5cf6' },
                                { label: 'Credits', value: '850', color: '#6366f1' },
                            ].map(s => (
                                <div key={s.label} style={{
                                    padding: '7px 10px',
                                    borderRadius: 8,
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid var(--border-faint)',
                                    textAlign: 'center',
                                }}>
                                    <div style={{ fontSize: 14, fontWeight: 800, color: s.color, fontFamily: 'var(--font-display)' }}>{s.value}</div>
                                    <div style={{ fontSize: 9, color: 'var(--text-muted)', fontWeight: 600, marginTop: 1 }}>{s.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="user-card">
                    <div className="user-avatar" style={{ fontSize: 13 }}>
                        {user.name.charAt(0)}
                    </div>
                    <AnimatePresence>
                        {!sidebarCollapsed && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                style={{ flex: 1, minWidth: 0 }}
                            >
                                <div className="user-name truncate">{user.name}</div>
                                <div className="user-role">{user.department} · {user.year}</div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    {!sidebarCollapsed && (
                        <LogOut size={13} style={{ color: 'var(--text-muted)', flexShrink: 0, cursor: 'pointer' }} />
                    )}
                </div>
            </div>
        </motion.aside>
    );
}
