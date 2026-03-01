import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Shield, CheckCircle, AlertTriangle, Info,
    Sparkles, Brain, FileText, Search, Globe,
    Lock, Eye, RefreshCw, AlertCircle, Copy
} from 'lucide-react';
import Header from '../components/Header';

const OPENROUTER_KEY = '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';

const CHECKS = [
    { id: 'bias', icon: Brain, label: 'Bias Detection', desc: 'Scan text for gender, racial, or cultural bias', color: '#8b5cf6' },
    { id: 'plagiarism', icon: FileText, label: 'Plagiarism Check', desc: 'Verify originality and detect copied content', color: '#6366f1' },
    { id: 'content', icon: Shield, label: 'Content Safety', desc: 'Check for harmful, inappropriate or offensive content', color: '#10b981' },
    { id: 'citation', icon: Globe, label: 'Citation Helper', desc: 'Get proper APA/MLA/IEEE formatted citations', color: '#0ea5e9' },
    { id: 'privacy', icon: Lock, label: 'Privacy Check', desc: 'Detect personal/sensitive data in text', color: '#f59e0b' },
    { id: 'factcheck', icon: CheckCircle, label: 'Fact Check', desc: 'Verify claims and identify potential misinformation', color: '#ec4899' },
];

const PRINCIPLES = [
    { title: 'Transparency', desc: 'All AI outputs are clearly labeled as AI-generated', emoji: '🔍' },
    { title: 'Fairness', desc: 'Bias detection ensures inclusive and equitable content', emoji: '⚖️' },
    { title: 'Privacy First', desc: 'No student data is stored or shared externally', emoji: '🔒' },
    { title: 'Human Oversight', desc: 'AI assists but never replaces human judgment', emoji: '🧠' },
    { title: 'Attribution', desc: 'All AI-generated content is properly attributed', emoji: '📝' },
    { title: 'Safe & Inclusive', desc: 'Content moderation keeps campus spaces welcoming', emoji: '🛡️' },
];

export default function ResponsibleAI() {
    const [selectedCheck, setSelectedCheck] = useState('bias');
    const [inputText, setInputText] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    const checkDef = CHECKS.find(c => c.id === selectedCheck);

    const systemPrompts = {
        bias: `You are an AI bias detection expert. Analyze the given text for:
1. **Gender bias** - Stereotyping or exclusion based on gender
2. **Cultural/racial bias** - Language that favors certain cultures
3. **Socioeconomic bias** - Assumptions about wealth or class
4. **Ability bias** - Language excluding people with disabilities
For each bias found: quote the problematic text, explain why it's biased, and suggest a neutral alternative.
End with an overall **Bias Score**: LOW / MEDIUM / HIGH with explanation.
Be constructive and educational.`,

        plagiarism: `You are an academic integrity checker. Analyze the given text for:
1. **Originality Assessment** - Is this likely original writing?
2. **Common phrases** - Identify any clichés or commonly reused academic phrases
3. **Writing consistency** - Flag any sudden style changes that might indicate copying
4. **Citation suggestions** - Identify claims that need citations
5. **Originality Score** (0-100%) estimate
Provide actionable feedback for students submitting academic work.`,

        content: `You are a content safety moderator for a campus platform. Check the text for:
1. **Harmful content** (violence, self-harm, hate speech)
2. **Inappropriate content** (sexual, drug-related)
3. **Bullying/harassment** potential
4. **Misinformation** red flags
Rate each category: ✅ Safe | ⚠️ Caution | 🚫 Flagged
Overall Safety Rating: Safe / Needs Review / Blocked
Always be supportive and suggest constructive alternatives when issues are found.`,

        citation: `You are an academic citation expert. For the given text:
1. Identify all claims, statistics, and facts that need citations
2. Generate proper citations in these formats:
   - **APA 7th Edition**
   - **MLA 9th Edition**  
   - **IEEE Style**
3. Suggest reputable academic sources (journals, books) for each claim
4. Format citations ready to paste into a bibliography
If the text is a topic/subject, generate a list of recommend sources on that topic.`,

        privacy: `You are a data privacy expert for student platforms. Scan the text for:
1. **PII (Personally Identifiable Information)**: Names, phone numbers, emails, addresses
2. **Academic data**: Roll numbers, grades, institution-specific IDs
3. **Financial data**: Bank details, payment info
4. **Health data**: Medical information
For each finding: flag it, explain the risk, and suggest a redacted version.
Privacy Risk Level: LOW / MEDIUM / HIGH`,

        factcheck: `You are a fact-checking assistant for student content. Analyze the text for:
1. **Verifiable claims** - Statistics, dates, named events
2. **Potential misinformation** - Common misconceptions or viral myths
3. **Missing context** - Claims that are technically true but misleading
4. **Assessment** for each claim: ✅ Likely True | ⚠️ Unverified | ❌ Likely False
Provide reputable sources students can use to verify claims independently.
Be educational and encourage critical thinking.`,
    };

    const handleAnalyze = async () => {
        if (!inputText.trim()) return;
        setIsAnalyzing(true);
        setResult('');
        setError('');

        try {
            const res = await fetch(`${OPENROUTER_KEY.startsWith('sk') ? 'https://openrouter.ai/api/v1' : ''}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${OPENROUTER_KEY}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': 'http://localhost:5173',
                    'X-Title': 'CampusForge Responsible AI',
                },
                body: JSON.stringify({
                    model: 'openai/gpt-4o',
                    messages: [
                        { role: 'system', content: systemPrompts[selectedCheck] },
                        { role: 'user', content: inputText },
                    ],
                    stream: true,
                    temperature: 0.3,
                    max_tokens: 1200,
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
                        setResult(full);
                    } catch { }
                }
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header title="Responsible AI" subtitle="Bias detection, plagiarism checks, content safety & citation helper — all AI-powered" />

            <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {/* Principles */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                    {PRINCIPLES.map((p, i) => (
                        <motion.div key={p.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                            className="stat-card" style={{ padding: '16px' }}>
                            <div style={{ fontSize: 22, marginBottom: 7 }}>{p.emoji}</div>
                            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 3 }}>{p.title}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>{p.desc}</div>
                        </motion.div>
                    ))}
                </div>

                <div style={{ display: 'flex', gap: 20 }}>
                    {/* Check Selector */}
                    <div style={{ flex: '0 0 280px' }}>
                        <div className="card card-p">
                            <div className="section-title" style={{ marginBottom: 12 }}>AI Safety Tools</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                {CHECKS.map(check => (
                                    <motion.button key={check.id} whileHover={{ x: 2 }} whileTap={{ scale: 0.98 }}
                                        onClick={() => { setSelectedCheck(check.id); setResult(''); setError(''); }}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, cursor: 'pointer',
                                            background: selectedCheck === check.id ? `${check.color}15` : 'transparent',
                                            border: `1px solid ${selectedCheck === check.id ? check.color + '30' : 'transparent'}`,
                                            transition: 'all 0.18s',
                                        }}>
                                        <div style={{ width: 32, height: 32, borderRadius: 8, background: `${check.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                            <check.icon size={14} style={{ color: check.color }} />
                                        </div>
                                        <div style={{ textAlign: 'left' }}>
                                            <div style={{ fontSize: 12.5, fontWeight: 600, color: selectedCheck === check.id ? check.color : 'var(--text-primary)' }}>{check.label}</div>
                                            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 1 }}>{check.desc}</div>
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Analysis Panel */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <div className="card card-p">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                                <div style={{ width: 40, height: 40, borderRadius: 10, background: `${checkDef.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <checkDef.icon size={18} style={{ color: checkDef.color }} />
                                </div>
                                <div>
                                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{checkDef.label}</div>
                                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{checkDef.desc}</div>
                                </div>
                            </div>
                            <textarea
                                value={inputText}
                                onChange={e => setInputText(e.target.value)}
                                placeholder="Paste your essay, report, social post, or any text to analyze..."
                                rows={6}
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
                                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                                    onClick={handleAnalyze} disabled={!inputText.trim() || isAnalyzing}
                                    className="btn btn-primary" style={{ gap: 8 }}>
                                    {isAnalyzing ? (
                                        <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}><RefreshCw size={13} /></motion.div>Analyzing...</>
                                    ) : (
                                        <><Sparkles size={13} />Run {checkDef.label}</>
                                    )}
                                </motion.button>
                            </div>
                        </div>

                        {error && (
                            <div style={{ padding: '12px 14px', borderRadius: 10, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', fontSize: 12, color: '#fca5a5' }}>
                                <AlertCircle size={13} style={{ display: 'inline', marginRight: 6, color: '#ef4444' }} />{error}
                            </div>
                        )}

                        {(result || isAnalyzing) && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card card-p">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                                    <div>
                                        <div className="section-title">{isAnalyzing ? 'Analyzing...' : 'Analysis Result'}</div>
                                        <div className="section-subtitle">Powered by GPT-4o via OpenRouter</div>
                                    </div>
                                    {result && !isAnalyzing && (
                                        <button onClick={() => navigator.clipboard.writeText(result)} className="btn btn-secondary" style={{ fontSize: 11 }}>
                                            <Copy size={11} /> Copy
                                        </button>
                                    )}
                                </div>
                                <div style={{
                                    background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.06)',
                                    borderRadius: 10, padding: '14px 16px', maxHeight: 420, overflowY: 'auto',
                                    fontSize: 13, lineHeight: 1.8, color: 'var(--text-primary)', whiteSpace: 'pre-wrap',
                                }}>
                                    {result || <span style={{ color: 'var(--text-muted)' }}>Generating analysis...</span>}
                                    {isAnalyzing && <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.6, repeat: Infinity }}
                                        style={{ display: 'inline-block', width: 2, height: '1em', background: '#8b5cf6', verticalAlign: 'middle', marginLeft: 2, borderRadius: 1 }} />}
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
