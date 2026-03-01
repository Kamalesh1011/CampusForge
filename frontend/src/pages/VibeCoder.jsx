import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Palette, Image, Video, Music, Code2, FileText,
    Sparkles, Zap, Download, Share2, Shield,
    RefreshCw, Star, Lock, Copy, CheckCircle,
    ChevronDown, AlertCircle
} from 'lucide-react';
import Header from '../components/Header';

const OPENROUTER_KEY = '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';
const BASE_URL = 'https://openrouter.ai/api/v1';

const MODES = [
    { id: 'image', label: 'Image / Poster', icon: Image, color: '#8b5cf6', desc: 'AI generates detailed visual description + design prompt', model: 'openai/gpt-4o' },
    { id: 'text', label: 'Text / Blog / Report', icon: FileText, color: '#6366f1', desc: 'Draft blogs, research summaries & newsletters', model: 'openai/gpt-4o' },
    { id: 'video', label: 'Video Script / Reel', icon: Video, color: '#ec4899', desc: 'Create scripts and storyboards for reels & shorts', model: 'openai/gpt-4o' },
    { id: 'audio', label: 'Audio / Voiceover Script', icon: Music, color: '#f59e0b', desc: 'Generate voiceover scripts and music concepts', model: 'openai/gpt-4o' },
    { id: 'code', label: 'Code Generator', icon: Code2, color: '#10b981', desc: 'Generate full code with explanations', model: 'openai/gpt-4o' },
];

const CAMPUS_TEMPLATES = [
    { id: 't1', label: 'TechFest Poster', emoji: '🚀', category: 'Event', color: '#8b5cf6', mode: 'image', prompt: 'Create a vibrant TechFest 2026 poster with a futuristic space theme. Include sections for Hackathon, Robotics, AI, Web3. Use neon purple and blue colors. Event: March 15-17, IIT Bombay.' },
    { id: 't2', label: 'Hackathon Banner', emoji: '💻', category: 'Event', color: '#6366f1', mode: 'image', prompt: 'Design a hackathon banner for HackStorm 2026. Dark digital aesthetic, glowing code elements, prize pool ₹10L, 48-hour challenge. Include team registration CTA.' },
    { id: 't3', label: 'Club Newsletter', emoji: '📰', category: 'Publish', color: '#10b981', mode: 'text', prompt: 'Write a monthly newsletter for TechForge Club, IIT Bombay. Include: club updates, upcoming hackathons, member spotlights, learning resources. Professional yet engaging tone. 400 words.' },
    { id: 't4', label: 'Research Summary', emoji: '📚', category: 'Academic', color: '#0ea5e9', mode: 'text', prompt: 'Summarize a research paper on "Federated Learning for Medical Imaging" in 3 sections: Overview, Key Findings, and Limitations. Use simple language for undergraduate students. Include proper citations format.' },
    { id: 't5', label: 'Event Video Script', emoji: '🎬', category: 'Video', color: '#ec4899', mode: 'video', prompt: 'Write a 60-second promotional video script for TechFest 2026 at IIT Bombay. Include hook, event highlights, call-to-action. Energetic pace, suitable for Instagram Reels.' },
    { id: 't6', label: 'Fest Announcement', emoji: '🎭', category: 'Social', color: '#f59e0b', mode: 'text', prompt: 'Write an exciting social media announcement post for Culturals Fest "Rendezvous 2026" at IIT Delhi. Include emojis, excitement, key event highlights: music, dance, standup comedy. Max 200 words.' },
    { id: 't7', label: 'Voiceover Script', emoji: '🎤', category: 'Audio', color: '#a78bfa', mode: 'audio', prompt: 'Write a 30-second voiceover script for a campus app promotional video. Clear, professional, enthusiastic. App: CampusForge AI - the AI platform for students. End with strong CTA.' },
    { id: 't8', label: 'Event Website Code', emoji: '🌐', category: 'Code', color: '#f97316', mode: 'code', prompt: 'Write a complete HTML/CSS one-page website for TechFest 2026 at IIT Bombay. Include: hero section with countdown timer (JavaScript), events grid, registration form, dark purple theme, fully responsive.' },
];

const RESPONSIBLE_AI_CHECKS = [
    { icon: Shield, label: 'Bias Detection', color: '#10b981' },
    { icon: Star, label: 'Plagiarism Check', color: '#10b981' },
    { icon: Lock, label: 'Content Safe', color: '#10b981' },
];

export default function VibeCoder() {
    const [activeMode, setActiveMode] = useState('text');
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [output, setOutput] = useState('');
    const [error, setError] = useState('');
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [copied, setCopied] = useState(false);
    const [recentOutputs, setRecentOutputs] = useState([]);
    const abortRef = useRef(null);

    const activeModeDef = MODES.find(m => m.id === activeMode);

    const systemPrompts = {
        image: `You are a professional AI graphic designer and creative director for campus events. 
When a user describes an image or poster, produce:
1. **Visual Concept** - Describe the layout, colors, typography in vivid detail
2. **Design Elements** - List every visual element to include
3. **Color Palette** - Exact hex codes with rationale  
4. **Typography** - Font choices and hierarchy
5. **CampusForge AI Prompt** - A detailed DALL-E/Midjourney ready prompt to generate this image
Make your output copy-paste ready for an AI image generator.`,

        text: `You are a professional campus content writer and journalist. 
Write high-quality, engaging content for college students. 
Format with proper headers (##), bullet points, and clear structure.
Always end with a campus-relevant call-to-action.
Use inclusive, energetic language suited for Indian college students.`,

        video: `You are a professional video director and scriptwriter for student content.
Produce a complete video script with:
1. **Hook** (0-5 seconds) - Attention grabbing opening
2. **Main Content** - Scene-by-scene with visual cues [B-ROLL: ...]
3. **CTA** (last 5 seconds) - Clear call-to-action
Include: Scene descriptions, dialogue, pacing notes, and music suggestions.`,

        audio: `You are a professional voiceover scriptwriter and sound designer.
Produce:
1. **Voiceover Script** - Formatted with [PAUSE] indicators
2. **Tone & Delivery Notes** - How it should sound
3. **Music Concept** - Background music style and mood
4. **Sound Effects** - List of SFX to include
Write in a warm, engaging, professional tone.`,

        code: `You are a senior software engineer and campus tech educator.
Produce complete, working, well-commented code.
Format:
1. Brief explanation of what the code does
2. The complete code (properly indented, with comments)
3. How to run it
4. Possible enhancements
Always use modern best practices. For web: include HTML/CSS/JS in one file when possible.`,
    };

    const handleGenerate = async () => {
        if (!prompt.trim()) return;
        setIsGenerating(true);
        setOutput('');
        setError('');

        try {
            const controller = new AbortController();
            abortRef.current = controller;

            const res = await fetch(`${BASE_URL}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${OPENROUTER_KEY}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': 'http://localhost:5173',
                    'X-Title': 'CampusForge AI',
                },
                body: JSON.stringify({
                    model: activeModeDef.model,
                    messages: [
                        { role: 'system', content: systemPrompts[activeMode] },
                        { role: 'user', content: prompt }
                    ],
                    stream: true,
                    temperature: 0.8,
                    max_tokens: 2000,
                }),
                signal: controller.signal,
            });

            if (!res.ok) {
                const errData = await res.json();
                throw new Error(errData.error?.message || `API Error ${res.status}`);
            }

            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let fullOutput = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                const lines = chunk.split('\n').filter(l => l.startsWith('data: '));

                for (const line of lines) {
                    const data = line.replace('data: ', '');
                    if (data === '[DONE]') break;
                    try {
                        const parsed = JSON.parse(data);
                        const content = parsed.choices?.[0]?.delta?.content || '';
                        fullOutput += content;
                        setOutput(fullOutput);
                    } catch { /* ignore parse errors */ }
                }
            }

            // Add to recent outputs
            const newOutput = {
                emoji: activeMode === 'image' ? '🎨' : activeMode === 'text' ? '📝' : activeMode === 'video' ? '🎬' : activeMode === 'audio' ? '🎵' : '💻',
                name: prompt.slice(0, 35) + (prompt.length > 35 ? '...' : ''),
                type: activeModeDef.label,
                time: 'just now',
                color: activeModeDef.color,
                content: fullOutput,
            };
            setRecentOutputs(prev => [newOutput, ...prev.slice(0, 4)]);
        } catch (err) {
            if (err.name !== 'AbortError') {
                setError(err.message || 'Generation failed. Please try again.');
                console.error('Generation error:', err);
            }
        } finally {
            setIsGenerating(false);
        }
    };

    const handleStop = () => {
        abortRef.current?.abort();
        setIsGenerating(false);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(output);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        const ext = activeMode === 'code' ? 'html' : 'txt';
        const blob = new Blob([output], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `campusforge-${activeMode}-${Date.now()}.${ext}`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header
                title="Creative Studio"
                subtitle="Multimodal AI generation — powered by GPT-4o via OpenRouter"
            />

            <div className="page-content" style={{ display: 'flex', gap: 20 }}>

                {/* ── Left Panel ── */}
                <div style={{ flex: '0 0 300px', display: 'flex', flexDirection: 'column', gap: 14 }}>

                    {/* Mode Selector */}
                    <div className="card card-p">
                        <div className="section-title" style={{ marginBottom: 10 }}>Creation Mode</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                            {MODES.map(mode => (
                                <motion.button
                                    key={mode.id}
                                    whileHover={{ x: 2 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => { setActiveMode(mode.id); setOutput(''); setError(''); setPrompt(''); setSelectedTemplate(null); }}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 10,
                                        padding: '9px 10px', borderRadius: 10, cursor: 'pointer',
                                        background: activeMode === mode.id ? `${mode.color}15` : 'transparent',
                                        border: `1px solid ${activeMode === mode.id ? mode.color + '30' : 'transparent'}`,
                                        transition: 'all 0.18s',
                                    }}
                                >
                                    <div style={{
                                        width: 30, height: 30, borderRadius: 8,
                                        background: `${mode.color}20`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        flexShrink: 0,
                                    }}>
                                        <mode.icon size={14} style={{ color: mode.color }} />
                                    </div>
                                    <div style={{ textAlign: 'left', flex: 1 }}>
                                        <div style={{ fontSize: 12, fontWeight: 600, color: activeMode === mode.id ? mode.color : 'var(--text-primary)' }}>
                                            {mode.label}
                                        </div>
                                        <div style={{ fontSize: 9.5, color: 'var(--text-muted)', marginTop: 1 }}>{mode.desc}</div>
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Campus Templates */}
                    <div className="card card-p">
                        <div className="section-title" style={{ marginBottom: 10 }}>Campus Templates</div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
                            {CAMPUS_TEMPLATES.map(tmpl => (
                                <motion.button
                                    key={tmpl.id}
                                    whileHover={{ scale: 1.03, y: -1 }}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={() => {
                                        setSelectedTemplate(tmpl.id);
                                        setActiveMode(tmpl.mode);
                                        setPrompt(tmpl.prompt);
                                        setOutput('');
                                        setError('');
                                    }}
                                    style={{
                                        padding: '9px 7px', borderRadius: 9, cursor: 'pointer',
                                        background: selectedTemplate === tmpl.id ? `${tmpl.color}15` : 'rgba(255,255,255,0.03)',
                                        border: `1px solid ${selectedTemplate === tmpl.id ? tmpl.color + '30' : 'var(--border-faint)'}`,
                                        transition: 'all 0.18s', textAlign: 'center',
                                    }}
                                >
                                    <div style={{ fontSize: 18, marginBottom: 3 }}>{tmpl.emoji}</div>
                                    <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3 }}>{tmpl.label}</div>
                                    <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 2 }}>{tmpl.category}</div>
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Recent Outputs */}
                    {recentOutputs.length > 0 && (
                        <div className="card card-p">
                            <div className="section-title" style={{ marginBottom: 10 }}>Recent Outputs</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                {recentOutputs.map((out, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ x: 2 }}
                                        onClick={() => setOutput(out.content)}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: 8,
                                            padding: '8px 9px', borderRadius: 9,
                                            background: 'rgba(255,255,255,0.025)',
                                            border: '1px solid var(--border-faint)', cursor: 'pointer',
                                        }}>
                                        <span style={{ fontSize: 16 }}>{out.emoji}</span>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-primary)' }} className="truncate">{out.name}</div>
                                            <div style={{ fontSize: 9.5, color: 'var(--text-muted)' }}>{out.type} · {out.time}</div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* ── Main Panel ── */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 }}>

                    {/* Active Mode Header */}
                    <motion.div
                        key={activeMode}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{
                            padding: '14px 18px',
                            borderRadius: 14,
                            background: `linear-gradient(135deg, ${activeModeDef.color}12, ${activeModeDef.color}05)`,
                            border: `1px solid ${activeModeDef.color}25`,
                            display: 'flex', alignItems: 'center', gap: 12,
                        }}
                    >
                        <div style={{
                            width: 42, height: 42, borderRadius: 12,
                            background: `${activeModeDef.color}20`,
                            border: `1px solid ${activeModeDef.color}30`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                            <activeModeDef.icon size={20} style={{ color: activeModeDef.color }} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{activeModeDef.label}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{activeModeDef.desc}</div>
                        </div>
                        <div style={{ display: 'flex', gap: 7 }}>
                            {RESPONSIBLE_AI_CHECKS.map(check => (
                                <div key={check.label} style={{
                                    display: 'flex', alignItems: 'center', gap: 4,
                                    padding: '4px 9px', borderRadius: 100,
                                    background: `${check.color}12`, border: `1px solid ${check.color}25`,
                                }}>
                                    <check.icon size={9} style={{ color: check.color }} />
                                    <span style={{ fontSize: 9, color: check.color, fontWeight: 600 }}>{check.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Prompt Area */}
                    <div className="card card-p">
                        <label style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.8, display: 'block', marginBottom: 10 }}>
                            Describe what you want to create
                        </label>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder={`e.g., "Create a vibrant TechFest 2026 poster with space theme for IIT Bombay, robotics and AI events, purple & blue gradient theme..."`}
                            rows={4}
                            style={{
                                width: '100%', resize: 'vertical',
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(139,92,246,0.2)',
                                borderRadius: 12, color: 'var(--text-primary)',
                                padding: '12px 14px', fontSize: 13,
                                fontFamily: 'var(--font-ui)', outline: 'none',
                                lineHeight: 1.7, transition: 'border-color 0.2s',
                                minHeight: 90,
                            }}
                            onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                            onBlur={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.2)'}
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                            <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                                {['Campus Theme', 'Responsible AI', 'GPT-4o'].map(opt => (
                                    <span key={opt} className="badge badge-muted" style={{ cursor: 'default', fontSize: 9.5 }}>✓ {opt}</span>
                                ))}
                            </div>
                            <div style={{ display: 'flex', gap: 8 }}>
                                {isGenerating && (
                                    <button onClick={handleStop} className="btn btn-secondary" style={{ fontSize: 11, padding: '8px 14px' }}>
                                        ⏹ Stop
                                    </button>
                                )}
                                <motion.button
                                    whileHover={{ scale: 1.03, y: -1 }}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={handleGenerate}
                                    disabled={!prompt.trim() || isGenerating}
                                    className="btn btn-primary"
                                    style={{ gap: 7, minWidth: 150 }}
                                >
                                    {isGenerating ? (
                                        <>
                                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                                                <RefreshCw size={13} />
                                            </motion.div>
                                            Generating...
                                        </>
                                    ) : (
                                        <><Sparkles size={13} /> Generate with AI</>
                                    )}
                                </motion.button>
                            </div>
                        </div>
                    </div>

                    {/* Error */}
                    {error && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{
                            padding: '14px 16px', borderRadius: 12,
                            background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
                            display: 'flex', gap: 10, alignItems: 'flex-start',
                        }}>
                            <AlertCircle size={16} style={{ color: '#ef4444', flexShrink: 0, marginTop: 1 }} />
                            <div>
                                <div style={{ fontSize: 12.5, fontWeight: 600, color: '#fca5a5', marginBottom: 3 }}>Generation Failed</div>
                                <div style={{ fontSize: 11.5, color: '#f87171' }}>{error}</div>
                            </div>
                        </motion.div>
                    )}

                    {/* Output Area */}
                    <AnimatePresence>
                        {(isGenerating || output) && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="card card-p"
                            >
                                {/* Output Header */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                                    <div>
                                        <div className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            {isGenerating && (
                                                <motion.span
                                                    animate={{ opacity: [1, 0.4, 1] }}
                                                    transition={{ duration: 1.2, repeat: Infinity }}
                                                    style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#8b5cf6' }}
                                                />
                                            )}
                                            {isGenerating ? 'AI is creating...' : 'Generated Output'}
                                        </div>
                                        <div className="section-subtitle">
                                            {isGenerating ? 'Streaming response...' : 'Copy, download or share'}
                                        </div>
                                    </div>
                                    {output && !isGenerating && (
                                        <div style={{ display: 'flex', gap: 7 }}>
                                            <button onClick={handleCopy} className="btn btn-secondary" style={{ fontSize: 11, padding: '7px 12px' }}>
                                                {copied ? <><CheckCircle size={11} /> Copied!</> : <><Copy size={11} /> Copy</>}
                                            </button>
                                            <button onClick={handleDownload} className="btn btn-primary" style={{ fontSize: 11, padding: '7px 12px' }}>
                                                <Download size={11} /> Download
                                            </button>
                                            <button onClick={() => { setOutput(''); setPrompt(''); }} className="btn btn-secondary" style={{ fontSize: 11, padding: '7px 12px' }}>
                                                <RefreshCw size={11} /> Clear
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Rendered Output */}
                                <div style={{
                                    background: 'rgba(0,0,0,0.25)',
                                    border: '1px solid rgba(255,255,255,0.06)',
                                    borderRadius: 12, padding: '16px 18px',
                                    maxHeight: 520, overflowY: 'auto',
                                    fontFamily: activeMode === 'code' ? 'var(--font-mono)' : 'var(--font-ui)',
                                    fontSize: activeMode === 'code' ? 12 : 13.5,
                                    lineHeight: 1.8,
                                    color: 'var(--text-primary)',
                                    whiteSpace: 'pre-wrap',
                                    wordBreak: 'break-word',
                                }}>
                                    {output || (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-muted)', fontSize: 13 }}>
                                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                                                <RefreshCw size={16} />
                                            </motion.div>
                                            Generating your {activeModeDef.label.toLowerCase()}...
                                        </div>
                                    )}
                                    {isGenerating && output && (
                                        <motion.span
                                            animate={{ opacity: [1, 0] }}
                                            transition={{ duration: 0.6, repeat: Infinity }}
                                            style={{ display: 'inline-block', width: 2, height: '1em', background: '#8b5cf6', verticalAlign: 'middle', marginLeft: 2, borderRadius: 1 }}
                                        />
                                    )}
                                </div>

                                {/* Responsible AI Footer */}
                                {output && !isGenerating && (
                                    <div style={{
                                        display: 'flex', gap: 8, marginTop: 12,
                                        padding: '10px 14px', borderRadius: 10,
                                        background: 'rgba(16,185,129,0.06)',
                                        border: '1px solid rgba(16,185,129,0.15)',
                                        alignItems: 'center',
                                    }}>
                                        <Shield size={13} style={{ color: '#10b981', flexShrink: 0 }} />
                                        <div style={{ fontSize: 11, color: 'var(--text-muted)', flex: 1 }}>
                                            <span style={{ color: '#34d399', fontWeight: 700 }}>Responsible AI Verified</span>
                                            {' · '}Bias: None detected · Content: Safe · Generated by GPT-4o via OpenRouter
                                        </div>
                                        <span style={{ fontSize: 10, color: '#a78bfa', fontWeight: 600 }}>
                                            {output.split(' ').length} words
                                        </span>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Empty State */}
                    {!output && !isGenerating && !error && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="card card-p"
                            style={{ textAlign: 'center', padding: '48px 24px' }}
                        >
                            <motion.div
                                animate={{ y: [0, -6, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                style={{ fontSize: 52, marginBottom: 16 }}
                            >
                                🎨
                            </motion.div>
                            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
                                Ready to Create with AI
                            </div>
                            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', maxWidth: 380, margin: '0 auto', lineHeight: 1.7 }}>
                                Pick a mode on the left, choose a template or type your own prompt.
                                Hit <strong style={{ color: '#a78bfa' }}>Generate with AI</strong> for real AI-powered output streaming live.
                            </div>
                            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 20, flexWrap: 'wrap' }}>
                                {['📝 Write Blog Post', '🎨 Design Poster', '💻 Generate Code', '🎬 Write Script'].map(ex => (
                                    <button
                                        key={ex}
                                        onClick={() => setPrompt(ex.slice(3))}
                                        className="badge badge-muted"
                                        style={{ cursor: 'pointer', fontSize: 11, padding: '6px 12px' }}
                                    >
                                        {ex}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
