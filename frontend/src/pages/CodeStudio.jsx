import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Code2, Play, RefreshCw, Download, Copy, Sparkles, CheckCircle,
    Terminal, ChevronRight, AlertCircle
} from 'lucide-react';
import Header from '../components/Header';

const OPENROUTER_KEY = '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';

const LANGUAGES = [
    { id: 'python', label: 'Python', emoji: '🐍', color: '#10b981' },
    { id: 'javascript', label: 'JavaScript', emoji: '⚡', color: '#f59e0b' },
    { id: 'html', label: 'HTML/CSS', emoji: '🌐', color: '#6366f1' },
    { id: 'java', label: 'Java', emoji: '☕', color: '#f97316' },
    { id: 'cpp', label: 'C++', emoji: '⚙️', color: '#06b6d4' },
    { id: 'sql', label: 'SQL', emoji: '🗄️', color: '#ec4899' },
];

const TEMPLATES = [
    { label: 'Countdown Timer (JS)', prompt: 'Create a JavaScript event countdown timer that shows days, hours, minutes and seconds. Make it look good with CSS. For: TechFest 2026, March 15th 11:59 PM.' },
    { label: 'Student Dashboard (HTML)', prompt: 'Build a complete HTML/CSS student dashboard page with dark theme, stats cards (GPA, Attendance, Credits), subject grades table, and upcoming events sidebar. Make it beautiful.' },
    { label: 'Merge Sort (Python)', prompt: 'Write a Python implementation of Merge Sort with detailed comments explaining each step. Add time complexity analysis and a demo with sample data.' },
    { label: 'RESTful API (Python + FastAPI)', prompt: 'Create a FastAPI REST API for a campus events app. Include routes: GET /events, POST /events, GET /events/{id}, DELETE /events/{id}. Include proper response models.' },
    { label: 'Data Analysis (Python + pandas)', prompt: 'Write a complete Python script to analyze student performance data using pandas and matplotlib. Include: loading CSV, cleaning, computing stats, and 3 different visualizations.' },
    { label: 'MySQL College DB', prompt: 'Write SQL to create a complete university database with tables: Students, Courses, Enrollments, Faculty, Departments. Include sample INSERT data and 5 useful SELECT queries.' },
];

export default function CodeStudio() {
    const [selectedLang, setSelectedLang] = useState('python');
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    const langDef = LANGUAGES.find(l => l.id === selectedLang);

    const handleGenerate = async () => {
        if (!prompt.trim()) return;
        setIsGenerating(true);
        setCode('');
        setError('');

        const langInstructions = {
            python: 'Write in Python 3.10+. Include type hints, docstrings, and follow PEP 8.',
            javascript: 'Write modern JavaScript (ES2022+). Use async/await, proper error handling.',
            html: 'Write a complete HTML file with embedded CSS and optional JS. Make it responsive and beautiful.',
            java: 'Write in Java 17+. Include proper class structure, Javadoc comments.',
            cpp: 'Write in modern C++17. Include headers, use STL, add detailed comments.',
            sql: 'Write standard SQL compatible with MySQL/PostgreSQL. Include sample data.',
        };

        try {
            const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${OPENROUTER_KEY}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': 'http://localhost:5173',
                    'X-Title': 'CampusForge AI Code Studio',
                },
                body: JSON.stringify({
                    model: 'openai/gpt-4o',
                    messages: [
                        {
                            role: 'system',
                            content: `You are an expert ${selectedLang} programmer and campus tech educator. ${langInstructions[selectedLang]}
When generating code:
1. ALWAYS wrap code in proper markdown code blocks
2. Write complete, working, well-commented code
3. First write a brief explanation of what the code does (1-2 sentences)
4. Then write the complete code
5. After the code, briefly explain how to run it
6. Keep explanations concise — let the code speak for itself`
                        },
                        { role: 'user', content: prompt }
                    ],
                    stream: true,
                    temperature: 0.2,
                    max_tokens: 2500,
                }),
            });

            if (!res.ok) throw new Error(`API Error ${res.status}`);

            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let full = '';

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
                        full += content;
                        setCode(full);
                    } catch { }
                }
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        const ext = { python: 'py', javascript: 'js', html: 'html', java: 'java', cpp: 'cpp', sql: 'sql' };
        const blob = new Blob([code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `campusforge-code.${ext[selectedLang] || 'txt'}`;
        a.click();
    };

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header title="AI Code Studio" subtitle="Generate, explain and debug code — powered by GPT-4o" />

            <div className="page-content" style={{ display: 'flex', gap: 18 }}>
                {/* Left Panel */}
                <div style={{ flex: '0 0 270px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {/* Languages */}
                    <div className="card card-p">
                        <div className="section-title" style={{ marginBottom: 10 }}>Language</div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
                            {LANGUAGES.map(lang => (
                                <motion.button key={lang.id} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                                    onClick={() => { setSelectedLang(lang.id); setCode(''); setError(''); }}
                                    style={{
                                        padding: '10px 8px', borderRadius: 10, cursor: 'pointer', textAlign: 'center',
                                        background: selectedLang === lang.id ? `${lang.color}18` : 'rgba(255,255,255,0.03)',
                                        border: `1px solid ${selectedLang === lang.id ? lang.color + '35' : 'var(--border-faint)'}`,
                                        transition: 'all 0.18s',
                                    }}>
                                    <div style={{ fontSize: 20, marginBottom: 4 }}>{lang.emoji}</div>
                                    <div style={{ fontSize: 11, fontWeight: 600, color: selectedLang === lang.id ? lang.color : 'var(--text-primary)' }}>{lang.label}</div>
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Templates */}
                    <div className="card card-p">
                        <div className="section-title" style={{ marginBottom: 10 }}>Quick Templates</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            {TEMPLATES.map(t => (
                                <motion.button key={t.label} whileHover={{ x: 2 }} whileTap={{ scale: 0.97 }}
                                    onClick={() => { setPrompt(t.prompt); setCode(''); setError(''); }}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 8, padding: '9px 10px', borderRadius: 9, cursor: 'pointer',
                                        background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-faint)', transition: 'all 0.18s',
                                    }}>
                                    <Code2 size={12} style={{ color: '#a78bfa', flexShrink: 0 }} />
                                    <span style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--text-secondary)', textAlign: 'left' }}>{t.label}</span>
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Panel */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {/* Language Header */}
                    <div style={{
                        padding: '12px 16px', borderRadius: 12,
                        background: `linear-gradient(135deg, ${langDef.color}12, ${langDef.color}05)`,
                        border: `1px solid ${langDef.color}25`,
                        display: 'flex', alignItems: 'center', gap: 10,
                    }}>
                        <span style={{ fontSize: 24 }}>{langDef.emoji}</span>
                        <div>
                            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{langDef.label} Code Generation</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>GPT-4o · Clean code · Comments included</div>
                        </div>
                    </div>

                    {/* Prompt */}
                    <div className="card card-p">
                        <label style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.8, display: 'block', marginBottom: 9 }}>
                            Describe what to code
                        </label>
                        <textarea
                            value={prompt}
                            onChange={e => setPrompt(e.target.value)}
                            placeholder={`e.g., "Write a Python script that reads student marks from a CSV, computes average, and plots a grade distribution chart with matplotlib."`}
                            rows={4}
                            style={{
                                width: '100%', resize: 'vertical',
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(139,92,246,0.2)',
                                borderRadius: 12, color: 'var(--text-primary)',
                                padding: '12px 14px', fontSize: 13,
                                fontFamily: 'var(--font-ui)', outline: 'none', lineHeight: 1.7,
                            }}
                            onFocus={e => e.target.style.borderColor = '#8b5cf6'}
                            onBlur={e => e.target.style.borderColor = 'rgba(139,92,246,0.2)'}
                        />
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
                            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={handleGenerate}
                                disabled={!prompt.trim() || isGenerating} className="btn btn-primary" style={{ gap: 7, minWidth: 160 }}>
                                {isGenerating ? (
                                    <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}><RefreshCw size={13} /></motion.div>Generating...</>
                                ) : (
                                    <><Sparkles size={13} /> Generate Code</>
                                )}
                            </motion.button>
                        </div>
                    </div>

                    {error && (
                        <div style={{ padding: '12px 14px', borderRadius: 10, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', fontSize: 12, color: '#fca5a5' }}>
                            <AlertCircle size={13} style={{ display: 'inline', marginRight: 6, color: '#ef4444' }} />{error}
                        </div>
                    )}

                    {/* Code Output */}
                    {(code || isGenerating) && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card card-p">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                <div>
                                    <div className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                                        <Terminal size={14} style={{ color: langDef.color }} />
                                        {isGenerating ? 'Writing code...' : 'Generated Code'}
                                    </div>
                                    <div className="section-subtitle">GPT-4o · {langDef.label}</div>
                                </div>
                                {code && !isGenerating && (
                                    <div style={{ display: 'flex', gap: 7 }}>
                                        <button onClick={handleCopy} className="btn btn-secondary" style={{ fontSize: 11, padding: '6px 11px' }}>
                                            {copied ? <><CheckCircle size={11} /> Copied!</> : <><Copy size={11} /> Copy</>}
                                        </button>
                                        <button onClick={handleDownload} className="btn btn-primary" style={{ fontSize: 11, padding: '6px 11px' }}>
                                            <Download size={11} /> Download
                                        </button>
                                    </div>
                                )}
                            </div>
                            <div style={{
                                background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.07)',
                                borderRadius: 10, padding: '14px 16px', maxHeight: 500, overflowY: 'auto',
                                fontFamily: 'var(--font-mono)', fontSize: 12.5, lineHeight: 1.7,
                                color: '#e2e8f0', whiteSpace: 'pre-wrap', wordBreak: 'break-word',
                            }}>
                                {code || <span style={{ color: 'var(--text-muted)' }}>Generating code...</span>}
                                {isGenerating && <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.6, repeat: Infinity }}
                                    style={{ display: 'inline-block', width: 2, height: '1em', background: langDef.color, verticalAlign: 'middle', marginLeft: 2, borderRadius: 1 }} />}
                            </div>
                        </motion.div>
                    )}

                    {!code && !isGenerating && !error && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card card-p" style={{ textAlign: 'center', padding: '44px 20px' }}>
                            <div style={{ fontSize: 52, marginBottom: 14 }}>💻</div>
                            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 7 }}>AI Code Studio</div>
                            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', maxWidth: 380, margin: '0 auto', lineHeight: 1.7 }}>
                                Pick a language and template, or describe what you need. GPT-4o writes clean, commented, production-ready code.
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
