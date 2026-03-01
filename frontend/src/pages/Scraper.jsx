import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    RefreshCw, CheckCircle, AlertCircle, Globe2,
    Calendar, Trophy, GraduationCap, Zap, ExternalLink
} from 'lucide-react';
import Header from '../components/Header';
import useStore from '../store/useStore';

const SOURCES = [
    { name: 'devfolio.co', label: 'Devfolio', emoji: '💻', category: 'Hackathons', color: '#8b5cf6' },
    { name: 'unstop.com', label: 'Unstop', emoji: '🏆', category: 'Competitions', color: '#6366f1' },
    { name: 'mlh.io', label: 'MLH', emoji: '🌐', category: 'Tech Events', color: '#0ea5e9' },
    { name: 'internshala.com', label: 'Internshala', emoji: '💼', category: 'Internships', color: '#10b981' },
];

const LIVE_EVENTS = [
    { id: 1, name: 'Smart India Hackathon 2026', source: 'devfolio.co', type: 'Hackathon', prize: '₹10 Lakh', date: 'Apr 1-3, 2026', participants: '48,000+', fresh: true },
    { id: 2, name: 'Google Summer of Code 2026', source: 'google.com', type: 'Internship', prize: '$5,000 Stipend', date: 'May-Aug 2026', participants: '20,000+', fresh: true },
    { id: 3, name: 'HackWithInfy 2026', source: 'unstop.com', type: 'Hackathon', prize: '₹3 Lakh', date: 'Mar 20, 2026', participants: '12,000+', fresh: false },
    { id: 4, name: 'GitHub Campus Expert Program', source: 'github.com', type: 'Leadership', prize: 'Certification + Perks', date: 'Mar 31, 2026', participants: '500+', fresh: true },
    { id: 5, name: 'Microsoft Imagine Cup 2026', source: 'mlh.io', type: 'Hackathon', prize: '$100,000', date: 'Apr 15, 2026', participants: '3,000+', fresh: false },
    { id: 6, name: 'Amazon ML Challenge', source: 'unstop.com', type: 'ML Contest', prize: '₹5 Lakh', date: 'Mar 28, 2026', participants: '8,500+', fresh: true },
];

export default function Scraper() {
    const { scraperStatus, scraperResults, lastScraped, runScraper } = useStore();

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header
                title="Live Campus Feed"
                subtitle="Real-time campus events, hackathons & opportunities across India"
            />

            <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                {/* Scraper Control */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        padding: '20px 24px',
                        borderRadius: 18,
                        background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(99,102,241,0.07))',
                        border: '1px solid rgba(139,92,246,0.2)',
                        display: 'flex', alignItems: 'center', gap: 20,
                    }}
                >
                    <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
                            🌐 Campus Intelligence Feed
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                            Last updated: {lastScraped} · Monitors Devfolio, Unstop, MLH, Internshala & more
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            {scraperStatus === 'scraping' ? (
                                <><span className="dot-live" /><span style={{ fontSize: 11, color: 'var(--emerald-400)', fontWeight: 600 }}>Fetching...</span></>
                            ) : scraperStatus === 'done' ? (
                                <><CheckCircle size={13} style={{ color: '#10b981' }} /><span style={{ fontSize: 11, color: '#10b981', fontWeight: 600 }}>Updated</span></>
                            ) : (
                                <><span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Ready</span></>
                            )}
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={runScraper}
                            disabled={scraperStatus === 'scraping'}
                            className="btn btn-primary"
                            style={{ gap: 8, padding: '9px 18px' }}
                        >
                            <motion.div animate={scraperStatus === 'scraping' ? { rotate: 360 } : {}} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                                <RefreshCw size={13} />
                            </motion.div>
                            {scraperStatus === 'scraping' ? 'Scanning...' : 'Refresh Feed'}
                        </motion.button>
                    </div>
                </motion.div>

                {/* Sources Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
                    {SOURCES.map((source, i) => {
                        const result = scraperResults.find(r => r.source === source.name);
                        return (
                            <motion.div
                                key={source.name}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.06 }}
                                className="stat-card"
                                style={{ padding: '16px', position: 'relative', overflow: 'hidden' }}
                            >
                                <div style={{
                                    position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                                    background: `linear-gradient(90deg, ${source.color}, transparent)`,
                                }} />
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                                    <span style={{ fontSize: 22 }}>{source.emoji}</span>
                                    <div>
                                        <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>{source.label}</div>
                                        <div style={{ fontSize: 9.5, color: 'var(--text-muted)' }}>{source.category}</div>
                                    </div>
                                </div>
                                {result ? (
                                    <div style={{ display: 'flex', gap: 10 }}>
                                        <div style={{ textAlign: 'center', flex: 1 }}>
                                            <div style={{ fontSize: 18, fontWeight: 800, color: source.color }}>{result.events || result.internships || '—'}</div>
                                            <div style={{ fontSize: 9, color: 'var(--text-muted)', fontWeight: 600 }}>Events</div>
                                        </div>
                                        <div style={{ textAlign: 'center', flex: 1 }}>
                                            <div style={{ fontSize: 18, fontWeight: 800, color: '#10b981' }}>{result.hackathons || result.events || '—'}</div>
                                            <div style={{ fontSize: 9, color: 'var(--text-muted)', fontWeight: 600 }}>Hackathons</div>
                                        </div>
                                    </div>
                                ) : (
                                    <div style={{
                                        fontSize: 10, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5,
                                        padding: '6px 8px', borderRadius: 7,
                                        background: scraperStatus === 'scraping' ? 'rgba(139,92,246,0.08)' : 'rgba(255,255,255,0.03)',
                                    }}>
                                        {scraperStatus === 'scraping' ? (
                                            <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}><RefreshCw size={10} /></motion.div>Scanning source...</>
                                        ) : (
                                            <><Globe2 size={10} />Click Refresh Feed</>
                                        )}
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>

                {/* Live Events Table */}
                <div className="card card-p">
                    <div className="flex-between" style={{ marginBottom: 16 }}>
                        <div>
                            <div className="section-title">Latest Campus Opportunities</div>
                            <div className="section-subtitle">Fresh from the web — auto-updated every hour</div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span className="dot-live" />
                            <span style={{ fontSize: 10, color: 'var(--emerald-400)', fontWeight: 600 }}>Live Feed</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {LIVE_EVENTS.map((evt, i) => (
                            <motion.div
                                key={evt.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                whileHover={{ x: 3 }}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 14,
                                    padding: '12px 14px', borderRadius: 12,
                                    background: 'rgba(255,255,255,0.025)',
                                    border: '1px solid var(--border-faint)', cursor: 'pointer',
                                    transition: 'all 0.18s',
                                }}
                            >
                                {/* Icon */}
                                <div style={{
                                    width: 38, height: 38, borderRadius: 10,
                                    background: 'rgba(139,92,246,0.12)',
                                    border: '1px solid rgba(139,92,246,0.2)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: 18, flexShrink: 0,
                                }}>
                                    {evt.type === 'Hackathon' ? '💻' : evt.type === 'Internship' ? '💼' : evt.type === 'ML Contest' ? '🤖' : '🏆'}
                                </div>

                                {/* Info */}
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                                        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }} className="truncate">{evt.name}</div>
                                        {evt.fresh && (
                                            <span style={{
                                                fontSize: 9, fontWeight: 800, padding: '1px 6px', borderRadius: 100,
                                                background: 'rgba(16,185,129,0.15)', color: '#34d399',
                                                border: '1px solid rgba(16,185,129,0.25)', flexShrink: 0,
                                            }}>NEW</span>
                                        )}
                                    </div>
                                    <div style={{ fontSize: 10.5, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 12 }}>
                                        <span><Globe2 size={9} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />{evt.source}</span>
                                        <span><Calendar size={9} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />{evt.date}</span>
                                        <span><GraduationCap size={9} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />{evt.participants}</span>
                                    </div>
                                </div>

                                {/* Prize + Badge */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: 12, fontWeight: 800, color: '#8b5cf6' }}>{evt.prize}</div>
                                        <span style={{
                                            fontSize: 9.5, fontWeight: 700, padding: '2px 8px', borderRadius: 100,
                                            background: 'rgba(139,92,246,0.12)', color: '#a78bfa',
                                            border: '1px solid rgba(139,92,246,0.2)',
                                        }}>{evt.type}</span>
                                    </div>
                                    <ExternalLink size={13} style={{ color: 'var(--text-muted)' }} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
