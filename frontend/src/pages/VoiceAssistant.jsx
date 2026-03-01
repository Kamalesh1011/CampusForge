import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Sparkles, GraduationCap, RefreshCw, Zap, Send, Volume2, BookOpen } from 'lucide-react';
import Header from '../components/Header';

const QUICK_COMMANDS = [
    { icon: '🎨', label: 'Create TechFest poster', color: '#8b5cf6' },
    { icon: '📚', label: 'Summarize my notes', color: '#6366f1' },
    { icon: '🤖', label: 'Build an event chatbot', color: '#10b981' },
    { icon: '💻', label: 'Help me debug my code', color: '#0ea5e9' },
    { icon: '🎵', label: 'Generate music for my video', color: '#f59e0b' },
    { icon: '📋', label: 'Find hackathons this month', color: '#ec4899' },
];

const CHAT_HISTORY = [
    {
        role: 'user',
        msg: 'Create an event poster for our college hackathon HackStorm 2026'
    },
    {
        role: 'ai',
        msg: "✨ I'm generating a vibrant poster for HackStorm 2026! I've applied a neon-on-dark digital theme, featuring team silhouettes, glowing code elements, and your hackathon branding. The poster includes event date, venue, and prize pool. Check your Creative Studio for the output — it passed all Responsible AI checks! 🎨\n\nWould you like me to also generate a social media reel version?"
    },
    {
        role: 'user',
        msg: 'Yes, also summarize the 3 research papers I uploaded'
    },
    {
        role: 'ai',
        msg: "📚 Here's a summary of your 3 research papers:\n\n1. **\"Neural Architectures for Low-Resource NLP\"** — Proposes adaptive attention mechanisms reducing compute by 40% for low-resource Indian languages.\n\n2. **\"Campus IoT Energy Optimization\"** — Real-time energy monitoring using RL-based control saving 28% energy on campus HVAC systems.\n\n3. **\"Federated Learning for Medical Imaging\"** — Privacy-preserving FL framework achieving 94.2% accuracy without sharing patient data.\n\nCitations have been auto-generated in APA format → Plagiarism free ✓"
    }
];

export default function VoiceAssistant() {
    const [isListening, setIsListening] = useState(false);
    const [inputText, setInputText] = useState('');
    const [chatHistory, setChatHistory] = useState(CHAT_HISTORY);
    const [isThinking, setIsThinking] = useState(false);

    const handleSend = (msg) => {
        const text = msg || inputText;
        if (!text.trim()) return;
        setChatHistory(prev => [...prev, { role: 'user', msg: text }]);
        setInputText('');
        setIsThinking(true);
        setTimeout(() => {
            setIsThinking(false);
            setChatHistory(prev => [...prev, {
                role: 'ai',
                msg: `🤖 Working on: "${text.slice(0, 40)}..." — I'm processing your request with Responsible AI checks enabled. Your output will be bias-free and properly attributed. Check Creative Studio or your Apps dashboard for the result!`
            }]);
        }, 2000);
    };

    const toggleListen = () => {
        setIsListening(!isListening);
        if (!isListening) {
            setTimeout(() => {
                setIsListening(false);
                setInputText('Create a poster for my TechFest 2026 event');
            }, 2500);
        }
    };

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header title="Campus Voice AI" subtitle="Ask anything — create, search, and build with voice or text" />

            <div className="page-content" style={{ display: 'flex', gap: 20, height: 'calc(100vh - 100px)', maxHeight: 780 }}>

                {/* ── Left Panel ── */}
                <div style={{ flex: '0 0 280px', display: 'flex', flexDirection: 'column', gap: 14 }}>

                    {/* Voice Orb */}
                    <div className="card card-p" style={{ textAlign: 'center', padding: '28px 20px' }}>
                        <motion.div
                            onClick={toggleListen}
                            animate={isListening ? {
                                scale: [1, 1.12, 1],
                                boxShadow: ['0 0 20px rgba(139,92,246,0.3)', '0 0 50px rgba(139,92,246,0.7)', '0 0 20px rgba(139,92,246,0.3)']
                            } : { scale: 1 }}
                            transition={{ duration: 1.5, repeat: isListening ? Infinity : 0 }}
                            style={{
                                width: 96, height: 96, borderRadius: '50%',
                                background: isListening
                                    ? 'radial-gradient(circle, #a78bfa 0%, #7c3aed 100%)'
                                    : 'radial-gradient(circle, #8b5cf6 0%, #6d28d9 100%)',
                                margin: '0 auto 16px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 0 30px rgba(139,92,246,0.4)',
                            }}
                        >
                            <Mic size={38} color="white" />
                        </motion.div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
                            {isListening ? '🎙️ Listening...' : 'Voice AI'}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 14 }}>
                            {isListening ? 'Speak now — I\'m ready' : 'Click to speak or type below'}
                        </div>
                        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                            {[
                                { icon: Volume2, label: 'Audio', color: '#8b5cf6' },
                                { icon: BookOpen, label: 'Research', color: '#6366f1' },
                                { icon: Sparkles, label: 'Create', color: '#10b981' },
                            ].map(({ icon: Icon, label, color }) => (
                                <div key={label} style={{
                                    padding: '6px 10px', borderRadius: 8, textAlign: 'center',
                                    background: `${color}10`, border: `1px solid ${color}25`,
                                }}>
                                    <Icon size={12} style={{ color, margin: '0 auto 3px' }} />
                                    <div style={{ fontSize: 9, color, fontWeight: 600 }}>{label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Commands */}
                    <div className="card card-p">
                        <div className="section-title" style={{ marginBottom: 10 }}>Quick Commands</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            {QUICK_COMMANDS.map(cmd => (
                                <motion.button
                                    key={cmd.label}
                                    whileHover={{ x: 3 }}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={() => handleSend(cmd.label)}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 10,
                                        padding: '9px 10px', borderRadius: 9, cursor: 'pointer',
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid var(--border-faint)',
                                        transition: 'all 0.18s', textAlign: 'left',
                                    }}
                                >
                                    <span style={{ fontSize: 16 }}>{cmd.icon}</span>
                                    <span style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--text-secondary)' }}>{cmd.label}</span>
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Chat Panel ── */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 }}>

                    {/* Chat History */}
                    <div className="card" style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                            {chatHistory.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.02 }}
                                    style={{
                                        display: 'flex',
                                        justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                    }}
                                >
                                    <div style={{
                                        maxWidth: '80%',
                                        padding: '12px 16px', borderRadius: 14,
                                        background: msg.role === 'user'
                                            ? 'linear-gradient(135deg, #8b5cf6, #6366f1)'
                                            : 'rgba(255,255,255,0.04)',
                                        border: msg.role === 'ai' ? '1px solid rgba(139,92,246,0.15)' : 'none',
                                        borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                                    }}>
                                        {msg.role === 'ai' && (
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                                                <div style={{
                                                    width: 20, height: 20, borderRadius: 6,
                                                    background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                }}>
                                                    <Sparkles size={11} color="white" />
                                                </div>
                                                <span style={{ fontSize: 10.5, fontWeight: 700, color: '#a78bfa' }}>CampusForge AI</span>
                                            </div>
                                        )}
                                        <p style={{
                                            fontSize: 13, lineHeight: 1.7,
                                            color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                                            whiteSpace: 'pre-wrap',
                                        }}>{msg.msg}</p>
                                    </div>
                                </motion.div>
                            ))}

                            {isThinking && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '12px 16px' }}>
                                    {[0, 0.2, 0.4].map((d, i) => (
                                        <motion.div key={i} animate={{ y: [0, -6, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: d }}
                                            style={{ width: 8, height: 8, borderRadius: '50%', background: '#8b5cf6' }} />
                                    ))}
                                    <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 6 }}>CampusForge AI is thinking...</span>
                                </motion.div>
                            )}
                        </div>

                        {/* Input */}
                        <div style={{
                            padding: '14px 16px', borderTop: '1px solid var(--border-subtle)',
                            display: 'flex', gap: 10, alignItems: 'flex-end',
                        }}>
                            <motion.button
                                whileHover={{ scale: 1.08 }}
                                whileTap={{ scale: 0.93 }}
                                onClick={toggleListen}
                                style={{
                                    width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                                    background: isListening ? '#8b5cf6' : 'rgba(139,92,246,0.12)',
                                    border: '1px solid rgba(139,92,246,0.3)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: 'pointer', transition: 'all 0.2s',
                                }}
                            >
                                <Mic size={16} color={isListening ? 'white' : '#a78bfa'} />
                            </motion.button>
                            <textarea
                                value={inputText}
                                onChange={e => setInputText(e.target.value)}
                                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                                placeholder="Type or use voice — ask me to create, build, or find anything..."
                                rows={2}
                                style={{
                                    flex: 1, resize: 'none',
                                    background: 'rgba(255,255,255,0.04)',
                                    border: '1px solid rgba(139,92,246,0.2)',
                                    borderRadius: 12, color: 'var(--text-primary)',
                                    padding: '10px 14px', fontSize: 13,
                                    fontFamily: 'var(--font-ui)', outline: 'none',
                                    lineHeight: 1.5,
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                                onBlur={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.2)'}
                            />
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleSend()}
                                className="btn btn-primary"
                                style={{ padding: '10px 16px', flexShrink: 0 }}
                            >
                                <Send size={14} />
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
