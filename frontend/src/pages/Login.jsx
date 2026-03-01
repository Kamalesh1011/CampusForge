import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, ArrowRight, ShieldCheck, Mail, Sparkles, GraduationCap } from 'lucide-react';
import useStore from '../store/useStore';

export default function Login() {
    const { login } = useStore();
    const [isRegister, setIsRegister] = useState(false);
    const [loading, setLoading] = useState(false);

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            login();
        }, 1500);
    };

    return (
        <div style={{
            height: '100vh', width: '100vw',
            display: 'flex', background: '#030712',
            overflow: 'hidden', position: 'relative'
        }}>
            {/* Ambient Background */}
            <div style={{
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                width: '120vw', height: '120vw',
                background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, rgba(3,7,18,1) 60%)',
                zIndex: 0
            }} />
            {/* Top-left violet glow */}
            <div style={{
                position: 'absolute', top: -150, left: -100,
                width: 500, height: 500, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(139,92,246,0.12), transparent)',
                zIndex: 0, pointerEvents: 'none'
            }} />
            {/* Bottom-right blue glow */}
            <div style={{
                position: 'absolute', bottom: -100, right: -100,
                width: 400, height: 400, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(99,102,241,0.1), transparent)',
                zIndex: 0, pointerEvents: 'none'
            }} />

            {/* Floating feats */}
            {['🎨 Poster Generator', '💻 AI Code Studio', '🤖 No-Code Apps', '🎵 Audio AI', '📚 Research Tool', '🎬 Video Creator'].map((feat, i) => (
                <motion.div
                    key={feat}
                    animate={{ y: [0, -8, 0], opacity: [0.35, 0.6, 0.35] }}
                    transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.7 }}
                    style={{
                        position: 'absolute',
                        top: `${15 + (i % 3) * 30}%`,
                        left: i < 3 ? `${3 + i * 3}%` : undefined,
                        right: i >= 3 ? `${3 + (i - 3) * 3}%` : undefined,
                        background: 'rgba(139,92,246,0.08)',
                        border: '1px solid rgba(139,92,246,0.15)',
                        borderRadius: 10,
                        padding: '6px 12px',
                        fontSize: 11,
                        color: 'rgba(196,181,253,0.7)',
                        fontWeight: 600,
                        zIndex: 0,
                        whiteSpace: 'nowrap',
                    }}
                >
                    {feat}
                </motion.div>
            ))}

            <div style={{
                flex: 1, display: 'flex', flexDirection: 'column',
                justifyContent: 'center', alignItems: 'center', zIndex: 1,
                padding: 20
            }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    style={{
                        width: '100%', maxWidth: 440,
                        background: 'rgba(255,255,255,0.02)',
                        backdropFilter: 'blur(30px)',
                        border: '1px solid rgba(139,92,246,0.15)',
                        borderRadius: 24, padding: 36,
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 60px rgba(139,92,246,0.08)'
                    }}
                >
                    <div style={{ textAlign: 'center', marginBottom: 32 }}>
                        <motion.div
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            style={{
                                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                                width: 64, height: 64, borderRadius: 18,
                                background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
                                boxShadow: '0 8px 30px rgba(139,92,246,0.5), inset 0 1px 0 rgba(255,255,255,0.2)',
                                marginBottom: 16
                            }}
                        >
                            <GraduationCap size={30} color="white" />
                        </motion.div>
                        <h1 style={{
                            fontSize: 28, fontWeight: 800, color: 'white',
                            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                            letterSpacing: -0.5, marginBottom: 6
                        }}>CampusForge AI</h1>
                        <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.6 }}>
                            Generative AI for Every Student<br />
                            <span style={{ color: '#6366f1', fontSize: 11 }}>✨ Create · Build · Collaborate</span>
                        </p>
                    </div>

                    {/* Toggle */}
                    <div style={{ display: 'flex', gap: 8, marginBottom: 24, background: 'rgba(0,0,0,0.25)', padding: 4, borderRadius: 12, border: '1px solid rgba(139,92,246,0.1)' }}>
                        {['Login', 'Register'].map((label) => {
                            const active = label === 'Login' ? !isRegister : isRegister;
                            return (
                                <button
                                    key={label}
                                    onClick={() => setIsRegister(label === 'Register')}
                                    style={{
                                        flex: 1, padding: '10px 0', fontSize: 13, fontWeight: 600,
                                        borderRadius: 10, border: 'none', cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        background: active ? 'rgba(139,92,246,0.2)' : 'transparent',
                                        color: active ? '#c4b5fd' : '#64748b',
                                        boxShadow: active ? '0 2px 8px rgba(139,92,246,0.2)' : 'none'
                                    }}
                                >{label}</button>
                            );
                        })}
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94a3b8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                Username
                            </label>
                            <div style={{ position: 'relative' }}>
                                <User size={18} style={{ position: 'absolute', top: 14, left: 16, color: '#64748b' }} />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Enter your username"
                                    required
                                    style={{
                                        width: '100%', padding: '14px 16px 14px 46px',
                                        borderRadius: 12, border: '1px solid rgba(139,92,246,0.2)',
                                        background: 'rgba(0,0,0,0.3)', color: 'white', fontSize: 15,
                                        outline: 'none', transition: 'border-color 0.2s',
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                                    onBlur={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.2)'}
                                />
                            </div>
                        </div>

                        {isRegister && (
                            <div style={{ marginBottom: 16 }}>
                                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94a3b8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                    College Email
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Mail size={18} style={{ position: 'absolute', top: 14, left: 16, color: '#64748b' }} />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@college.edu.in"
                                        required
                                        style={{
                                            width: '100%', padding: '14px 16px 14px 46px',
                                            borderRadius: 12, border: '1px solid rgba(139,92,246,0.2)',
                                            background: 'rgba(0,0,0,0.3)', color: 'white', fontSize: 15,
                                            outline: 'none', transition: 'border-color 0.2s',
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                                        onBlur={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.2)'}
                                    />
                                </div>
                            </div>
                        )}

                        <div style={{ marginBottom: 24 }}>
                            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94a3b8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                Password
                            </label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{ position: 'absolute', top: 14, left: 16, color: '#64748b' }} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    style={{
                                        width: '100%', padding: '14px 16px 14px 46px',
                                        borderRadius: 12, border: '1px solid rgba(139,92,246,0.2)',
                                        background: 'rgba(0,0,0,0.3)', color: 'white', fontSize: 15,
                                        outline: 'none', transition: 'border-color 0.2s',
                                        letterSpacing: 2
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                                    onBlur={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.2)'}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !username || !password || (isRegister && !email)}
                            style={{
                                width: '100%', padding: '14px', borderRadius: 12,
                                background: (username && password) ? 'linear-gradient(135deg, #8b5cf6, #6366f1)' : 'rgba(255,255,255,0.05)',
                                color: (username && password) ? 'white' : '#64748b',
                                border: 'none', fontSize: 14, fontWeight: 700,
                                cursor: (username && password) ? 'pointer' : 'not-allowed',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                transition: 'all 0.2s',
                                boxShadow: (username && password) ? '0 8px 20px rgba(139,92,246,0.4)' : 'none'
                            }}
                        >
                            {loading ? (
                                <span style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                            ) : (
                                <>{isRegister ? 'Create Account' : 'Enter CampusForge'} <ArrowRight size={16} /></>
                            )}
                        </button>
                    </form>

                    <div style={{ marginTop: 28, paddingTop: 20, borderTop: '1px solid rgba(139,92,246,0.1)', display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#64748b', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>
                            <ShieldCheck size={14} style={{ color: '#8b5cf6' }} />
                            <span>Privacy-First · Responsible AI Built-In</span>
                        </div>
                        <div style={{ display: 'flex', gap: 16, fontSize: 10, color: '#475569', marginTop: 4 }}>
                            {['🎓 IITs & NITs', '🏆 10K+ Clubs', '🚀 1.8L Students'].map(tag => (
                                <span key={tag}>{tag}</span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
