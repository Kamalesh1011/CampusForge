import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    BookOpen, Trophy, GraduationCap, Zap, ExternalLink,
    Search, Star, Users, Calendar, CheckCircle2, Filter
} from 'lucide-react';
import Header from '../components/Header';

const CATEGORIES = ['All', 'Scholarships', 'Internships', 'Hackathons', 'Research', 'Study Abroad', 'Competitions'];

const RESOURCES = [
    { id: 1, name: 'PM Scholarship Scheme', category: 'Scholarships', org: 'Ministry of Education', amount: '₹75,000/year', deadline: 'Apr 30, 2026', eligible: 'All UG/PG students', emoji: '🎓', color: '#8b5cf6', link: 'https://scholarships.gov.in', difficulty: 'Easy', popular: true },
    { id: 2, name: 'Google Summer of Code 2026', category: 'Internships', org: 'Google', amount: '$5,000 stipend', deadline: 'Apr 2, 2026', eligible: '18+ students, open source', emoji: '💻', color: '#10b981', link: 'https://summerofcode.withgoogle.com', difficulty: 'Hard', popular: true },
    { id: 3, name: 'Microsoft Research Internship', category: 'Internships', org: 'Microsoft', amount: '₹80,000/month', deadline: 'Mar 31, 2026', eligible: 'CSE/ECE 3rd/4th year', emoji: '🔬', color: '#06b6d4', link: 'https://microsoft.com/careers', difficulty: 'Hard', popular: true },
    { id: 4, name: 'DST-INSPIRE Fellowship', category: 'Research', org: 'Dept. of Science & Tech', amount: '₹80,000/year', deadline: 'Jun 30, 2026', eligible: 'Top 1% in 12th, pursuing BSc/BE', emoji: '⚡', color: '#f59e0b', link: 'https://online-inspire.gov.in', difficulty: 'Medium', popular: false },
    { id: 5, name: 'DAAD Scholarship India', category: 'Study Abroad', org: 'German Academic Exchange', amount: '€934/month', deadline: 'Oct 31, 2026', eligible: 'Masters/PhD students', emoji: '🌍', color: '#ec4899', link: 'https://daad.de', difficulty: 'Hard', popular: false },
    { id: 6, name: 'Internshala Student Partner', category: 'Internships', org: 'Internshala', amount: '₹5,000 + Equity', deadline: 'Ongoing', eligible: 'All college students', emoji: '🤝', color: '#6366f1', link: 'https://internshala.com', difficulty: 'Easy', popular: true },
    { id: 7, name: 'Tata Innovation Fellowship', category: 'Research', org: 'Tata Trusts', amount: '₹50,000/month', deadline: 'May 15, 2026', eligible: 'PhD students, focus on India problems', emoji: '🏭', color: '#f97316', link: '#', difficulty: 'Hard', popular: false },
    { id: 8, name: 'ACM ICPC 2026', category: 'Competitions', org: 'ACM', amount: 'World Trip + Prizes', deadline: 'Aug 2026', eligible: 'Current students (≤24 yrs)', emoji: '🏆', color: '#0ea5e9', link: 'https://icpc.global', difficulty: 'Hard', popular: true },
    { id: 9, name: 'Amazon ML Challenge', category: 'Competitions', org: 'Amazon', amount: '₹5 Lakh + PPO', deadline: 'Mar 28, 2026', eligible: 'UG/PG CS students', emoji: '🤖', color: '#f59e0b', link: '#', difficulty: 'Medium', popular: true },
    { id: 10, name: 'National Means-cum-Merit Scholarship', category: 'Scholarships', org: 'MHRD', amount: '₹12,000/year', deadline: 'Nov every year', eligible: 'Class 9-12 + UG first year', emoji: '📚', color: '#10b981', link: 'https://scholarships.gov.in', difficulty: 'Easy', popular: false },
];

const DIFFICULTY_COLORS = { Easy: '#10b981', Medium: '#f59e0b', Hard: '#ef4444' };

export default function Loans() {
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [selected, setSelected] = useState(null);

    const filtered = RESOURCES.filter(r => {
        const matchCat = activeCategory === 'All' || r.category === activeCategory;
        const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) || r.org.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header title="Campus Resources" subtitle="Scholarships, internships, fellowships & competitions for students" />

            <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                {/* Hero Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
                    {[
                        { label: 'Scholarships', value: '50+', emoji: '🎓', color: '#8b5cf6' },
                        { label: 'Internships', value: '200+', emoji: '💼', color: '#10b981' },
                        { label: 'Research Grants', value: '30+', emoji: '🔬', color: '#06b6d4' },
                        { label: 'Competitions', value: '100+', emoji: '🏆', color: '#f59e0b' },
                    ].map((stat, i) => (
                        <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                            className="stat-card" style={{ textAlign: 'center', padding: '16px' }}>
                            <div style={{ fontSize: 28, marginBottom: 6 }}>{stat.emoji}</div>
                            <div style={{ fontSize: 22, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Search + Filter */}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                    <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
                        <Search size={13} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input className="input" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search opportunities..." style={{ paddingLeft: 34 }} />
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {CATEGORIES.map(cat => (
                            <button key={cat} onClick={() => setActiveCategory(cat)}
                                style={{
                                    padding: '6px 13px', borderRadius: 100, cursor: 'pointer',
                                    background: activeCategory === cat ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.04)',
                                    border: `1px solid ${activeCategory === cat ? 'rgba(139,92,246,0.4)' : 'var(--border-faint)'}`,
                                    color: activeCategory === cat ? '#c4b5fd' : 'var(--text-muted)',
                                    fontSize: 11.5, fontWeight: 600, transition: 'all 0.18s',
                                }}>
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results + Detail */}
                <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 380px' : '1fr 1fr', gap: 14, transition: 'all 0.3s' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr' : '1fr 1fr', gap: 12 }}>
                        {filtered.map((res, i) => (
                            <motion.div
                                key={res.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.04 }}
                                whileHover={{ y: -2 }}
                                onClick={() => setSelected(selected?.id === res.id ? null : res)}
                                className="card card-p"
                                style={{ cursor: 'pointer', border: `1px solid ${selected?.id === res.id ? res.color + '40' : 'var(--border-subtle)'}` }}
                            >
                                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
                                    <div style={{ width: 40, height: 40, borderRadius: 10, background: `${res.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{res.emoji}</div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>{res.name}</div>
                                        <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{res.org}</div>
                                    </div>
                                    {res.popular && <span style={{ fontSize: 9, fontWeight: 800, padding: '2px 7px', borderRadius: 100, background: 'rgba(139,92,246,0.12)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.2)', flexShrink: 0 }}>🔥 Popular</span>}
                                </div>
                                <div style={{ display: 'flex', gap: 12, marginBottom: 10, fontSize: 11, color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                                    <span style={{ color: '#34d399', fontWeight: 700 }}>{res.amount}</span>
                                    <span><Calendar size={9} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />Until {res.deadline}</span>
                                </div>
                                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                                    <span className="badge badge-muted" style={{ fontSize: 9.5 }}>{res.category}</span>
                                    <span style={{
                                        fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 100,
                                        background: `${DIFFICULTY_COLORS[res.difficulty]}12`,
                                        color: DIFFICULTY_COLORS[res.difficulty],
                                        border: `1px solid ${DIFFICULTY_COLORS[res.difficulty]}25`,
                                    }}>{res.difficulty}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Detail Panel */}
                    {selected && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card card-p"
                            style={{ height: 'fit-content', position: 'sticky', top: 0, border: `1px solid ${selected.color}35` }}>
                            <div style={{ fontSize: 44, marginBottom: 12 }}>{selected.emoji}</div>
                            <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>{selected.name}</div>
                            <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 18 }}>{selected.org}</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                                {[
                                    { label: 'Amount / Benefit', value: selected.amount },
                                    { label: 'Deadline', value: selected.deadline },
                                    { label: 'Eligibility', value: selected.eligible },
                                    { label: 'Category', value: selected.category },
                                    { label: 'Difficulty', value: selected.difficulty },
                                ].map(item => (
                                    <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.label}</span>
                                        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{item.value}</span>
                                    </div>
                                ))}
                            </div>
                            <div style={{ display: 'flex', gap: 8 }}>
                                <a href={selected.link} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', fontSize: 12 }}>
                                    Apply Now <ExternalLink size={11} />
                                </a>
                                <button onClick={() => setSelected(null)} className="btn btn-secondary" style={{ fontSize: 12 }}>✕</button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
