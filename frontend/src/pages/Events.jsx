import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar, MapPin, Users, Tag, Search,
    ExternalLink, Star, ChevronRight, Filter,
    Trophy, GraduationCap, Zap, Globe
} from 'lucide-react';
import Header from '../components/Header';
import useStore from '../store/useStore';

const CATEGORIES = ['All', 'Techfest', 'Hackathon', 'Culturals', 'Workshop', 'Summit', 'Sports'];

const ALL_EVENTS = [
    { id: 1, name: 'TechFest 2026', college: 'IIT Bombay', category: 'Techfest', date: 'March 15-17, 2026', registrations: '2,400+', color: '#8b5cf6', emoji: '🚀', tags: ['Robotics', 'AI', 'Web3', 'Hackathon'], desc: "Asia's largest college techfest featuring 50+ events.", link: 'https://techfest.org', prize: '₹25L Prize Pool', status: 'Open', featured: true },
    { id: 2, name: 'HackIndia 2026', college: 'Pan India', category: 'Hackathon', date: 'March 20-22, 2026', registrations: '5,000+', color: '#6366f1', emoji: '💻', tags: ['AI', 'Cloud', 'Blockchain'], desc: "India's biggest online hackathon with ₹10 Lakh prize pool.", link: 'https://hackindia.xyz', prize: '₹10L Prize Pool', status: 'Open', featured: true },
    { id: 3, name: 'Rendezvous 2026', college: 'IIT Delhi', category: 'Culturals', date: 'April 5-7, 2026', registrations: '10,000+', color: '#ec4899', emoji: '🎭', tags: ['Dance', 'Music', 'Theatre', 'Art'], desc: "North India's premier cultural festival.", link: 'http://rdv.iitd.ac.in', prize: 'Certificates + Cash', status: 'Open', featured: true },
    { id: 4, name: 'Research Symposium 2026', college: 'BITS Pilani', category: 'Workshop', date: 'April 12, 2026', registrations: '800+', color: '#06b6d4', emoji: '🔬', tags: ['Research', 'Papers', 'ML', 'Biotech'], desc: 'Annual research symposium for UG/PG students.', link: '#', prize: 'Best Paper Awards', status: 'Upcoming', featured: false },
    { id: 5, name: 'App Dev Workshop', college: 'VIT Vellore', category: 'Workshop', date: 'March 28, 2026', registrations: '1,200+', color: '#f59e0b', emoji: '📱', tags: ['Flutter', 'React', 'AI'], desc: '2-day intensive workshop on AI-powered mobile apps.', link: '#', prize: 'Participation Certs', status: 'Open', featured: false },
    { id: 6, name: 'E-Summit IIM Ahmedabad', college: 'IIM Ahmedabad', category: 'Summit', date: 'April 18-19, 2026', registrations: '3,000+', color: '#10b981', emoji: '🌟', tags: ['Startup', 'Entrepreneurship', 'Pitching'], desc: 'Flagship entrepreneurship summit with startup pitches.', link: '#', prize: 'Funding Opportunities', status: 'Upcoming', featured: false },
    { id: 7, name: 'Smart India Hackathon', college: 'All India', category: 'Hackathon', date: 'April 1-3, 2026', registrations: '48,000+', color: '#f97316', emoji: '🇮🇳', tags: ['Government', 'Innovation', 'AI', 'Social'], desc: '36-hour national hackathon to solve real government challenges.', link: 'https://sih.gov.in', prize: '₹1L per team', status: 'Open', featured: true },
    { id: 8, name: 'Inter-IIT Sports Meet', college: 'IIT Kharagpur', category: 'Sports', date: 'Nov 20-25, 2026', registrations: '5,000+', color: '#ef4444', emoji: '⚽', tags: ['Cricket', 'Football', 'Athletics', 'Esports'], desc: 'Annual inter-IIT sports extravaganza.', link: '#', prize: 'Championships + Trophies', status: 'Registration Soon', featured: false },
];

export default function Events() {
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [selected, setSelected] = useState(null);

    const filtered = ALL_EVENTS.filter(e => {
        const matchCat = activeCategory === 'All' || e.category === activeCategory;
        const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.college.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    const featured = ALL_EVENTS.filter(e => e.featured);

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header title="Events & Fests" subtitle="Campus hackathons, fests, workshops & competitions across India" />

            <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                {/* Featured Banner */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                    {featured.slice(0, 3).map((evt, i) => (
                        <motion.div
                            key={evt.id}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            whileHover={{ y: -3 }}
                            style={{
                                padding: '20px', borderRadius: 16, cursor: 'pointer', position: 'relative', overflow: 'hidden',
                                background: `linear-gradient(135deg, ${evt.color}18, ${evt.color}08)`,
                                border: `1px solid ${evt.color}30`,
                            }}
                            onClick={() => setSelected(selected?.id === evt.id ? null : evt)}
                        >
                            <div style={{ position: 'absolute', top: -20, right: -20, fontSize: 70, opacity: 0.08 }}>{evt.emoji}</div>
                            <div style={{ fontSize: 28, marginBottom: 10 }}>{evt.emoji}</div>
                            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>{evt.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>{evt.college} · {evt.date}</div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{
                                    fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 100,
                                    background: `${evt.color}20`, color: evt.color, border: `1px solid ${evt.color}30`,
                                }}>{evt.prize}</span>
                                <span style={{
                                    fontSize: 9.5, fontWeight: 800, padding: '2px 8px', borderRadius: 100,
                                    background: 'rgba(16,185,129,0.12)', color: '#34d399',
                                    border: '1px solid rgba(16,185,129,0.25)',
                                }}>⭐ Featured</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Search + Filters */}
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
                        <Search size={13} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            className="input"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search events, colleges..."
                            style={{ paddingLeft: 34 }}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {CATEGORIES.map(cat => (
                            <button key={cat} onClick={() => setActiveCategory(cat)}
                                style={{
                                    padding: '6px 14px', borderRadius: 100, cursor: 'pointer',
                                    background: activeCategory === cat ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.04)',
                                    border: `1px solid ${activeCategory === cat ? 'rgba(139,92,246,0.4)' : 'var(--border-faint)'}`,
                                    color: activeCategory === cat ? '#c4b5fd' : 'var(--text-muted)',
                                    fontSize: 12, fontWeight: 600, transition: 'all 0.18s',
                                }}>
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Events Grid + Detail */}
                <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 380px' : '1fr 1fr', gap: 14, transition: 'all 0.3s' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr' : '1fr 1fr', gap: 12 }}>
                        {filtered.map((evt, i) => (
                            <motion.div
                                key={evt.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                whileHover={{ y: -2 }}
                                onClick={() => setSelected(selected?.id === evt.id ? null : evt)}
                                className="card card-p"
                                style={{
                                    cursor: 'pointer',
                                    border: `1px solid ${selected?.id === evt.id ? evt.color + '40' : 'var(--border-subtle)'}`,
                                }}
                            >
                                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 10 }}>
                                    <div style={{ width: 42, height: 42, borderRadius: 12, background: `${evt.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{evt.emoji}</div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 3 }}>{evt.name}</div>
                                        <div style={{ fontSize: 10.5, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <GraduationCap size={10} /> {evt.college}
                                        </div>
                                    </div>
                                    <span style={{
                                        fontSize: 9.5, fontWeight: 700, padding: '2px 8px', borderRadius: 100,
                                        background: evt.status === 'Open' ? 'rgba(16,185,129,0.12)' : 'rgba(139,92,246,0.12)',
                                        color: evt.status === 'Open' ? '#34d399' : '#a78bfa',
                                        border: `1px solid ${evt.status === 'Open' ? 'rgba(16,185,129,0.25)' : 'rgba(139,92,246,0.25)'}`,
                                        flexShrink: 0,
                                    }}>{evt.status}</span>
                                </div>
                                <div style={{ display: 'flex', gap: 12, marginBottom: 10, fontSize: 10.5, color: 'var(--text-muted)' }}>
                                    <span><Calendar size={9} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />{evt.date}</span>
                                    <span><Users size={9} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />{evt.registrations}</span>
                                </div>
                                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                                    {evt.tags.slice(0, 3).map(tag => <span key={tag} className="badge badge-muted" style={{ fontSize: 9.5 }}>{tag}</span>)}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Detail Panel */}
                    <AnimatePresence>
                        {selected && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="card card-p"
                                style={{ height: 'fit-content', position: 'sticky', top: 0, border: `1px solid ${selected.color}35` }}
                            >
                                <div style={{ fontSize: 48, marginBottom: 12 }}>{selected.emoji}</div>
                                <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 6 }}>{selected.name}</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>{selected.desc}</div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                                    {[
                                        { label: 'College', value: selected.college },
                                        { label: 'Date', value: selected.date },
                                        { label: 'Registrations', value: selected.registrations },
                                        { label: 'Prize / Award', value: selected.prize },
                                        { label: 'Category', value: selected.category },
                                        { label: 'Status', value: selected.status },
                                    ].map(item => (
                                        <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.label}</span>
                                            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{item.value}</span>
                                        </div>
                                    ))}
                                </div>
                                <div style={{ display: 'flex', gap: 8 }}>
                                    <a href={selected.link} target="_blank" rel="noreferrer"
                                        className="btn btn-primary"
                                        style={{ flex: 1, justifyContent: 'center', fontSize: 12 }}>
                                        Register Now <ExternalLink size={11} />
                                    </a>
                                    <button onClick={() => setSelected(null)} className="btn btn-secondary" style={{ fontSize: 12 }}>✕</button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
