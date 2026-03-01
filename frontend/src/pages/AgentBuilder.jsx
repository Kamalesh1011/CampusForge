import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Bot, Plus, Layers, Zap, Settings, Play,
    MessageSquare, Calendar, Users, CheckSquare,
    FileText, Star, ChevronRight, Code2, Sparkles
} from 'lucide-react';
import Header from '../components/Header';

const CAMPUS_TEMPLATES = [
    {
        id: 't1', emoji: '🤖', name: 'Event Chatbot', desc: 'AI assistant for campus events & fests', category: 'Chatbot',
        color: '#8b5cf6', fields: ['Event Name', 'Schedule', 'FAQs', 'Registration Link']
    },
    {
        id: 't2', emoji: '📋', name: 'Attendance Tracker', desc: 'Track club or class attendance with AI', category: 'Tracker',
        color: '#6366f1', fields: ['Class Name', 'Members List', 'Date Range']
    },
    {
        id: 't3', emoji: '✅', name: 'Resume Checker', desc: 'AI-powered resume feedback for students', category: 'AI Tool',
        color: '#10b981', fields: ['Target Role', 'Resume Content', 'College Name']
    },
    {
        id: 't4', emoji: '📝', name: 'Registration App', desc: 'Event registration & team formation app', category: 'App',
        color: '#f59e0b', fields: ['Event Name', 'Max Team Size', 'Deadline', 'Fields to Collect']
    },
    {
        id: 't5', emoji: '📚', name: 'Note Summarizer', desc: 'Summarize lecture notes with AI', category: 'AI Tool',
        color: '#0ea5e9', fields: ['Subject', 'Notes Content', 'Output Format']
    },
    {
        id: 't6', emoji: '🎓', name: 'Club Assistant', desc: 'Virtual assistant for your club', category: 'Chatbot',
        color: '#ec4899', fields: ['Club Name', 'Activities', 'Contact Info']
    },
];

const BUILD_STEPS = [
    { step: 1, label: 'Pick Template', icon: Layers, done: false },
    { step: 2, label: 'Configure with AI', icon: Sparkles, done: false },
    { step: 3, label: 'Preview & Test', icon: Play, done: false },
    { step: 4, label: 'Deploy & Share', icon: Zap, done: false },
];

export default function AgentBuilder() {
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [currentStep, setCurrentStep] = useState(1);
    const [prompt, setPrompt] = useState('');
    const [isBuilding, setIsBuilding] = useState(false);
    const [built, setBuilt] = useState(false);

    const template = CAMPUS_TEMPLATES.find(t => t.id === selectedTemplate);

    const handleBuild = () => {
        if (!template) return;
        setIsBuilding(true);
        setTimeout(() => {
            setIsBuilding(false);
            setBuilt(true);
            setCurrentStep(4);
        }, 3000);
    };

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header title="No-Code App Maker" subtitle="Build campus apps, chatbots & AI tools — no coding required" />

            <div className="page-content" style={{ display: 'flex', gap: 20 }}>

                {/* ── Left: Template Grid ── */}
                <div style={{ flex: '0 0 340px' }}>
                    <div className="card card-p">
                        <div style={{ marginBottom: 14 }}>
                            <div className="section-title">Campus App Templates</div>
                            <div className="section-subtitle">Click a template to start building</div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {CAMPUS_TEMPLATES.map(tmpl => (
                                <motion.div
                                    key={tmpl.id}
                                    whileHover={{ x: 3 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => { setSelectedTemplate(tmpl.id); setCurrentStep(2); setBuilt(false); setPrompt(''); }}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 12,
                                        padding: '12px 14px', borderRadius: 12, cursor: 'pointer',
                                        background: selectedTemplate === tmpl.id ? `${tmpl.color}12` : 'rgba(255,255,255,0.03)',
                                        border: `1px solid ${selectedTemplate === tmpl.id ? tmpl.color + '35' : 'var(--border-faint)'}`,
                                        transition: 'all 0.18s',
                                    }}
                                >
                                    <div style={{
                                        width: 40, height: 40, borderRadius: 10,
                                        background: `${tmpl.color}18`,
                                        border: `1px solid ${tmpl.color}25`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: 20, flexShrink: 0,
                                    }}>{tmpl.emoji}</div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontSize: 13, fontWeight: 700, color: selectedTemplate === tmpl.id ? tmpl.color : 'var(--text-primary)' }}>
                                            {tmpl.name}
                                        </div>
                                        <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 2 }}>{tmpl.desc}</div>
                                    </div>
                                    <span style={{
                                        fontSize: 9.5, fontWeight: 700, padding: '2px 8px', borderRadius: 100,
                                        background: `${tmpl.color}14`, color: tmpl.color, border: `1px solid ${tmpl.color}25`,
                                    }}>{tmpl.category}</span>
                                </motion.div>
                            ))}
                        </div>
                        <div style={{
                            marginTop: 14, padding: '12px', borderRadius: 10,
                            background: 'rgba(139,92,246,0.06)', border: '1px dashed rgba(139,92,246,0.25)',
                            textAlign: 'center', cursor: 'pointer',
                        }}>
                            <Plus size={16} style={{ color: '#8b5cf6', margin: '0 auto 4px' }} />
                            <div style={{ fontSize: 11.5, fontWeight: 600, color: '#a78bfa' }}>Start from Scratch</div>
                            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Describe your app in plain English</div>
                        </div>
                    </div>
                </div>

                {/* ── Right: Build Panel ── */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>

                    {/* Progress Steps */}
                    <div className="card card-p">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                            {BUILD_STEPS.map((step, i) => (
                                <React.Fragment key={step.step}>
                                    <div style={{
                                        display: 'flex', alignItems: 'center', gap: 8, flex: 1,
                                        opacity: currentStep >= step.step ? 1 : 0.4,
                                    }}>
                                        <div style={{
                                            width: 32, height: 32, borderRadius: '50%',
                                            background: currentStep > step.step ? '#10b981' : currentStep === step.step ? '#8b5cf6' : 'rgba(255,255,255,0.06)',
                                            border: `2px solid ${currentStep >= step.step ? (currentStep > step.step ? '#10b981' : '#8b5cf6') : 'var(--border-faint)'}`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            flexShrink: 0, transition: 'all 0.3s',
                                        }}>
                                            <step.icon size={14} color="white" />
                                        </div>
                                        <span style={{
                                            fontSize: 11.5, fontWeight: 600,
                                            color: currentStep >= step.step ? 'var(--text-primary)' : 'var(--text-muted)',
                                        }}>{step.label}</span>
                                    </div>
                                    {i < BUILD_STEPS.length - 1 && (
                                        <div style={{
                                            height: 2, width: 24, flexShrink: 0,
                                            background: currentStep > step.step ? '#8b5cf6' : 'var(--border-faint)',
                                            transition: 'all 0.3s',
                                        }} />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    {/* Main Content Area */}
                    {!selectedTemplate ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="card card-p"
                            style={{ textAlign: 'center', padding: '60px 24px' }}
                        >
                            <div style={{ fontSize: 56, marginBottom: 16 }}>⚡</div>
                            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>
                                Pick a Campus Template
                            </div>
                            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', maxWidth: 360, margin: '0 auto', lineHeight: 1.7 }}>
                                Choose any template on the left to start building your app. No coding required — just fill in the details and let AI do the rest.
                            </div>
                        </motion.div>
                    ) : (
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedTemplate}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="card card-p"
                            >
                                {/* Template Header */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                                    <div style={{
                                        width: 52, height: 52, borderRadius: 14,
                                        background: `${template.color}18`, border: `1px solid ${template.color}30`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
                                    }}>{template.emoji}</div>
                                    <div>
                                        <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)' }}>{template.name}</div>
                                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 3 }}>{template.desc}</div>
                                    </div>
                                </div>

                                {!built ? (
                                    <>
                                        {/* AI Prompt */}
                                        <div style={{ marginBottom: 16 }}>
                                            <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.8, display: 'block', marginBottom: 8 }}>
                                                Describe your app in plain English
                                            </label>
                                            <textarea
                                                value={prompt}
                                                onChange={(e) => setPrompt(e.target.value)}
                                                placeholder={`e.g., "Create an event chatbot for TechFest 2026 at IIT Bombay that answers questions about schedule, venues, and registration. Support 50+ events and workshops."`}
                                                rows={4}
                                                style={{
                                                    width: '100%', resize: 'none',
                                                    background: 'rgba(255,255,255,0.04)',
                                                    border: '1px solid rgba(139,92,246,0.2)',
                                                    borderRadius: 12, color: 'var(--text-primary)',
                                                    padding: '12px 14px', fontSize: 13,
                                                    fontFamily: 'var(--font-ui)', outline: 'none',
                                                    lineHeight: 1.7, transition: 'border-color 0.2s',
                                                }}
                                                onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                                                onBlur={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.2)'}
                                            />
                                        </div>

                                        {/* Required Fields */}
                                        <div style={{ marginBottom: 20 }}>
                                            <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.8, display: 'block', marginBottom: 10 }}>
                                                Configure Fields
                                            </label>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                                                {template.fields.map(field => (
                                                    <div key={field}>
                                                        <label style={{ fontSize: 10.5, color: 'var(--text-muted)', display: 'block', marginBottom: 5 }}>{field}</label>
                                                        <input
                                                            placeholder={`Enter ${field.toLowerCase()}...`}
                                                            style={{
                                                                width: '100%', padding: '8px 12px',
                                                                borderRadius: 8, border: '1px solid var(--border-subtle)',
                                                                background: 'rgba(255,255,255,0.04)', color: 'var(--text-primary)',
                                                                fontSize: 12, outline: 'none',
                                                            }}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <motion.button
                                            whileHover={{ scale: 1.02, y: -1 }}
                                            whileTap={{ scale: 0.97 }}
                                            onClick={handleBuild}
                                            disabled={isBuilding}
                                            className="btn btn-primary"
                                            style={{ width: '100%', justifyContent: 'center', gap: 8 }}
                                        >
                                            {isBuilding ? (
                                                <>
                                                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                                                        <Settings size={14} />
                                                    </motion.div>
                                                    Building your app...
                                                </>
                                            ) : (
                                                <><Zap size={14} /> Build App with AI</>
                                            )}
                                        </motion.button>
                                    </>
                                ) : (
                                    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                                        <div style={{
                                            padding: '24px', borderRadius: 14,
                                            background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(139,92,246,0.06))',
                                            border: '1px solid rgba(16,185,129,0.2)',
                                            textAlign: 'center', marginBottom: 16,
                                        }}>
                                            <div style={{ fontSize: 48, marginBottom: 10 }}>🎉</div>
                                            <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 6 }}>
                                                {template.name} is Live!
                                            </div>
                                            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
                                                Your app has been built and deployed. Share the link below with your campus.
                                            </div>
                                            <div style={{
                                                padding: '10px 16px', borderRadius: 10,
                                                background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border-medium)',
                                                fontSize: 12, color: '#a78bfa', fontFamily: 'var(--font-mono)',
                                            }}>
                                                campusforge.ai/apps/{template.id}-techfest
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: 10 }}>
                                            <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center', fontSize: 12 }}>
                                                <Code2 size={13} /> View Code
                                            </button>
                                            <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', fontSize: 12 }}>
                                                <Zap size={13} /> Share App
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    )}
                </div>
            </div>
        </div>
    );
}
