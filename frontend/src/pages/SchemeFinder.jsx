import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, Sparkles, GraduationCap, MapPin,
    Calendar, Users, Trophy, ExternalLink,
    Filter, Star, Zap, ChevronRight
} from 'lucide-react';
import Header from '../components/Header';
import useStore from '../store/useStore';

const DOMAINS = ['All', 'AI/ML', 'Web Dev', 'Design', 'Research', 'Robotics', 'Entrepreneurship', 'Music', 'Social'];
const YEARS = ['All Years', '1st Year', '2nd Year', '3rd Year', '4th Year', 'PG'];

const PROJECTS = [
    {
        id: 'p1', title: 'AI-Powered Crop Disease Detector',
        type: 'Research', domain: 'AI/ML', college: 'IIT Kharagpur',
        team: '3-4 members', deadline: 'Apr 30, 2026',
        match: 98, color: '#8b5cf6', emoji: '🌱',
        skills: ['Python', 'TensorFlow', 'Computer Vision'],
        desc: 'Detect crop diseases using satellite imagery and deep learning models.',
    },
    {
        id: 'p2', title: 'Campus Lost & Found App',
        type: 'App', domain: 'Web Dev', college: 'VIT Vellore',
        team: '2-3 members', deadline: 'Mar 20, 2026',
        match: 92, color: '#6366f1', emoji: '📱',
        skills: ['React', 'Node.js', 'MongoDB'],
        desc: 'Build a campus-wide lost and found platform with AI matching.',
    },
    {
        id: 'p3', title: 'TechFest 2026 Brand Identity',
        type: 'Design', domain: 'Design', college: 'NID Ahmedabad',
        team: '2 members', deadline: 'Mar 10, 2026',
        match: 87, color: '#ec4899', emoji: '🎨',
        skills: ['Figma', 'Branding', 'Motion Design'],
        desc: 'Create complete visual identity for TechFest 2026 including logo, posters, and social media kit.',
    },
    {
        id: 'p4', title: 'Smart Campus Energy Monitor',
        type: 'IoT Project', domain: 'Robotics', college: 'BITS Goa',
        team: '4-5 members', deadline: 'May 15, 2026',
        match: 81, color: '#10b981', emoji: '⚡',
        skills: ['Arduino', 'IoT', 'Data Analytics'],
        desc: 'Monitor and optimize campus energy usage using IoT sensors and AI.',
    },
    {
        id: 'p5', title: 'Original Soundtrack for Short Film',
        type: 'Creative', domain: 'Music', college: 'Manipal',
        team: '1-2 members', deadline: 'Mar 25, 2026',
        match: 79, color: '#f59e0b', emoji: '🎵',
        skills: ['Music Production', 'Ableton', 'Mixing'],
        desc: 'Compose original background score for a 15-minute student short film.',
    },
    {
        id: 'p6', title: 'Mental Health Chatbot for Students',
        type: 'AI Tool', domain: 'AI/ML', college: 'NIMHANS',
        team: '3-5 members', deadline: 'Jun 1, 2026',
        match: 74, color: '#0ea5e9', emoji: '🧠',
        skills: ['NLP', 'Psychology', 'React'],
        desc: 'Empathetic AI chatbot to support student mental health with referral pathways.',
    },
];

export default function SchemeFinder() {
    const [queryText, setQueryText] = useState('');
    const [activeDomain, setActiveDomain] = useState('All');
    const [activeYear, setActiveYear] = useState('All Years');
    const [isSearching, setIsSearching] = useState(false);
    const [searched, setSearched] = useState(false);

    const { user } = useStore();

    const handleSearch = () => {
        setIsSearching(true);
        setTimeout(() => { setIsSearching(false); setSearched(true); }, 1800);
    };

    const filtered = PROJECTS.filter(p =>
        (activeDomain === 'All' || p.domain === activeDomain)
    );

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header title="Project Finder" subtitle="AI-powered matching for research projects, clubs & hackathons" />

            <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                {/* AI Search */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        padding: '24px',
                        borderRadius: 18,
                        background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(99,102,241,0.07))',
                        border: '1px solid rgba(139,92,246,0.2)',
                    }}
                >
                    <div style={{ marginBottom: 14 }}>
                        <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>
                            🎯 Find Your Perfect Project
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                            Tell AI what you're interested in — it finds the best matching projects for you
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <Sparkles size={14} style={{ position: 'absolute', top: '50%', left: 14, transform: 'translateY(-50%)', color: '#8b5cf6' }} />
                            <input
                                value={queryText}
                                onChange={e => setQueryText(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleSearch()}
                                placeholder="e.g., AI/ML projects for 3rd year CSE student interested in computer vision..."
                                style={{
                                    width: '100%', padding: '13px 14px 13px 40px',
                                    borderRadius: 12, border: '1px solid rgba(139,92,246,0.25)',
                                    background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)',
                                    fontSize: 13, outline: 'none', transition: 'border-color 0.2s',
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                                onBlur={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.25)'}
                            />
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={handleSearch}
                            className="btn btn-primary"
                            style={{ padding: '13px 24px', gap: 8 }}
                        >
                            {isSearching ? (
                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                                    <Sparkles size={14} />
                                </motion.div>
                            ) : <Search size={14} />}
                            {isSearching ? 'Finding...' : 'AI Match'}
                        </motion.button>
                    </div>
                    {/* Quick filters */}
                    <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
                        {['AI/ML for CSE', 'Design Projects', 'Hackathon Teams', 'Research Internships', 'Club Activities'].map(q => (
                            <button
                                key={q}
                                onClick={() => { setQueryText(q); }}
                                style={{
                                    padding: '4px 12px', borderRadius: 100, cursor: 'pointer',
                                    background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.2)',
                                    color: '#c4b5fd', fontSize: 10.5, fontWeight: 600, transition: 'all 0.18s',
                                }}
                            >
                                {q}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Domain Filter */}
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {DOMAINS.map(domain => (
                        <button
                            key={domain}
                            onClick={() => setActiveDomain(domain)}
                            style={{
                                padding: '6px 14px', borderRadius: 100, cursor: 'pointer',
                                background: activeDomain === domain ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.04)',
                                border: `1px solid ${activeDomain === domain ? 'rgba(139,92,246,0.4)' : 'var(--border-faint)'}`,
                                color: activeDomain === domain ? '#c4b5fd' : 'var(--text-muted)',
                                fontSize: 12, fontWeight: 600, transition: 'all 0.18s',
                            }}
                        >
                            {domain}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    {filtered.map((proj, i) => (
                        <motion.div
                            key={proj.id}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.06 }}
                            whileHover={{ y: -3, scale: 1.01 }}
                            className="card card-p"
                            style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
                        >
                            {/* Match score badge */}
                            <div style={{
                                position: 'absolute', top: 14, right: 14,
                                padding: '3px 9px', borderRadius: 100,
                                background: proj.match >= 90 ? 'rgba(16,185,129,0.15)' : 'rgba(139,92,246,0.15)',
                                border: `1px solid ${proj.match >= 90 ? 'rgba(16,185,129,0.3)' : 'rgba(139,92,246,0.3)'}`,
                                fontSize: 10, fontWeight: 800,
                                color: proj.match >= 90 ? '#34d399' : '#a78bfa',
                                display: 'flex', alignItems: 'center', gap: 3,
                            }}>
                                <Star size={9} fill="currentColor" /> {proj.match}% Match
                            </div>

                            {/* Header */}
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12, paddingRight: 80 }}>
                                <div style={{
                                    width: 44, height: 44, borderRadius: 12,
                                    background: `${proj.color}15`, border: `1px solid ${proj.color}25`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: 22, flexShrink: 0,
                                }}>{proj.emoji}</div>
                                <div>
                                    <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>{proj.title}</div>
                                    <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 3, display: 'flex', alignItems: 'center', gap: 5 }}>
                                        <GraduationCap size={10} /> {proj.college}
                                    </div>
                                </div>
                            </div>

                            <p style={{ fontSize: 11.5, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>{proj.desc}</p>

                            {/* Skills */}
                            <div style={{ display: 'flex', gap: 5, marginBottom: 12, flexWrap: 'wrap' }}>
                                {proj.skills.map(s => (
                                    <span key={s} className="badge badge-muted" style={{ fontSize: 9.5 }}>{s}</span>
                                ))}
                            </div>

                            {/* Meta */}
                            <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
                                <span style={{ fontSize: 10.5, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <Users size={10} /> {proj.team}
                                </span>
                                <span style={{ fontSize: 10.5, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <Calendar size={10} /> {proj.deadline}
                                </span>
                                <span style={{
                                    fontSize: 9.5, fontWeight: 700, padding: '2px 8px', borderRadius: 100,
                                    background: `${proj.color}12`, color: proj.color, border: `1px solid ${proj.color}25`,
                                }}>{proj.type}</span>
                            </div>

                            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', fontSize: 12 }}>
                                Apply to Join <ChevronRight size={12} />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
