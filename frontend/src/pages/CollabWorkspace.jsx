import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, Plus, MessageSquare, FileText, CheckSquare,
    Settings, Crown, Eye, Edit3, Trash2, Send, Zap
} from 'lucide-react';
import Header from '../components/Header';
import useStore from '../store/useStore';

const WORKSPACES = [
    { id: 'ws1', name: 'TechFest Core Team', members: 8, role: 'Admin', emoji: '🚀', color: '#8b5cf6', tasks: 12, done: 7, lastActive: '2m ago' },
    { id: 'ws2', name: 'HackStorm Dev Group', members: 4, role: 'Editor', emoji: '💻', color: '#6366f1', tasks: 6, done: 5, lastActive: '1h ago' },
    { id: 'ws3', name: 'Culturals Design Team', members: 6, role: 'Viewer', emoji: '🎨', color: '#ec4899', tasks: 9, done: 3, lastActive: '1d ago' },
];

const MEMBERS = [
    { name: 'Arjun Mehta', avatar: '👨‍💻', role: 'Admin', college: 'IIT Bombay', online: true },
    { name: 'Priya Nair', avatar: '👩‍💻', role: 'Editor', college: 'NIT Trichy', online: true },
    { name: 'Rahul Gupta', avatar: '👨‍🎨', role: 'Editor', college: 'SRCC Delhi', online: false },
    { name: 'Sneha K.', avatar: '👩‍🔬', role: 'Viewer', college: 'IISc Bangalore', online: true },
    { name: 'Aman Thakur', avatar: '👨‍🎤', role: 'Viewer', college: 'Manipal', online: false },
];

const TASKS = [
    { id: 1, title: 'Design main stage backdrop', assigned: 'Rahul Gupta', priority: 'High', status: 'In Progress', due: 'Mar 10' },
    { id: 2, title: 'Generate 20 event posters with AI', assigned: 'Priya Nair', priority: 'High', status: 'Done', due: 'Mar 8' },
    { id: 3, title: 'Create social media reel scripts', assigned: 'Sneha K.', priority: 'Medium', status: 'Todo', due: 'Mar 12' },
    { id: 4, title: 'Build event registration chatbot', assigned: 'Arjun Mehta', priority: 'High', status: 'In Progress', due: 'Mar 14' },
    { id: 5, title: 'Write sponsor pitch email', assigned: 'Aman Thakur', priority: 'Low', status: 'Todo', due: 'Mar 15' },
];

const MESSAGES = [
    { from: 'Priya', avatar: '👩‍💻', msg: 'Just uploaded all 20 posters! AI generated them in 8 minutes 🎉', time: '2m ago' },
    { from: 'Rahul', avatar: '👨‍🎨', msg: 'Backdrop design is 70% done. Need final color approval.', time: '15m ago' },
    { from: 'Arjun', avatar: '👨‍💻', msg: 'Chatbot is live! Testing on https://campusforge.ai/apps/ev1', time: '1h ago' },
];

const PRIORITY_COLORS = { High: '#ef4444', Medium: '#f59e0b', Low: '#10b981' };
const STATUS_COLORS = { Done: '#10b981', 'In Progress': '#8b5cf6', Todo: '#64748b' };

export default function CollabWorkspace() {
    const [activeWs, setActiveWs] = useState('ws1');
    const [activeTab, setActiveTab] = useState('tasks');
    const [newMsg, setNewMsg] = useState('');
    const [messages, setMessages] = useState(MESSAGES);

    const ws = WORKSPACES.find(w => w.id === activeWs);

    const handleSendMsg = () => {
        if (!newMsg.trim()) return;
        setMessages(prev => [{ from: 'Arjun', avatar: '👨‍💻', msg: newMsg, time: 'just now' }, ...prev]);
        setNewMsg('');
    };

    return (
        <div style={{ flex: 1, overflowY: 'auto' }}>
            <Header title="Collab Workspace" subtitle="Shared team workspaces for clubs, fests and project groups" />

            <div className="page-content" style={{ display: 'flex', gap: 16 }}>
                {/* Left: Workspace List */}
                <div style={{ flex: '0 0 260px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div className="card card-p">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                            <div className="section-title">My Workspaces</div>
                            <button className="btn btn-secondary" style={{ fontSize: 10.5, padding: '4px 10px' }}>
                                <Plus size={11} /> New
                            </button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                            {WORKSPACES.map(w => (
                                <motion.button key={w.id} whileHover={{ x: 2 }} onClick={() => setActiveWs(w.id)}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 10, padding: '10px 11px', borderRadius: 10, cursor: 'pointer',
                                        background: activeWs === w.id ? `${w.color}15` : 'rgba(255,255,255,0.03)',
                                        border: `1px solid ${activeWs === w.id ? w.color + '30' : 'var(--border-faint)'}`,
                                        transition: 'all 0.18s',
                                    }}>
                                    <div style={{ width: 36, height: 36, borderRadius: 10, background: `${w.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{w.emoji}</div>
                                    <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                                        <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>{w.name}</div>
                                        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>{w.members} members · {w.lastActive}</div>
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Members */}
                    <div className="card card-p">
                        <div className="section-title" style={{ marginBottom: 10 }}>Members ({MEMBERS.length})</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                            {MEMBERS.map(m => (
                                <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                                    <div style={{ position: 'relative' }}>
                                        <span style={{ fontSize: 22 }}>{m.avatar}</span>
                                        {m.online && <div style={{ position: 'absolute', bottom: 0, right: 0, width: 8, height: 8, borderRadius: '50%', background: '#10b981', border: '2px solid #0a0f1e' }} />}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{m.name}</div>
                                        <div style={{ fontSize: 9.5, color: 'var(--text-muted)' }}>{m.college}</div>
                                    </div>
                                    <span style={{
                                        fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 100,
                                        background: m.role === 'Admin' ? 'rgba(245,158,11,0.12)' : 'rgba(99,102,241,0.12)',
                                        color: m.role === 'Admin' ? '#fbbf24' : '#a78bfa',
                                    }}>{m.role === 'Admin' ? '👑' : ''} {m.role}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right: Workspace Content */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {/* Header */}
                    <div className="card card-p" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{ fontSize: 36 }}>{ws?.emoji}</div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)' }}>{ws?.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{ws?.members} members · Workspace</div>
                        </div>
                        <div style={{ display: 'flex', gap: 12, marginRight: 10 }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: 20, fontWeight: 800, color: '#8b5cf6' }}>{ws?.tasks}</div>
                                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Total Tasks</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: 20, fontWeight: 800, color: '#10b981' }}>{ws?.done}</div>
                                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Completed</div>
                            </div>
                        </div>
                        {/* Progress Bar */}
                        <div style={{ width: 100 }}>
                            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 5, textAlign: 'right' }}>{Math.round((ws?.done / ws?.tasks) * 100)}%</div>
                            <div style={{ height: 6, borderRadius: 10, background: 'rgba(255,255,255,0.06)' }}>
                                <div style={{ height: '100%', borderRadius: 10, width: `${(ws?.done / ws?.tasks) * 100}%`, background: 'linear-gradient(90deg, #8b5cf6, #10b981)' }} />
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--border-subtle)', paddingBottom: 1 }}>
                        {['tasks', 'chat', 'files'].map(tab => (
                            <button key={tab} onClick={() => setActiveTab(tab)} style={{
                                padding: '8px 18px', borderRadius: '10px 10px 0 0', cursor: 'pointer', fontSize: 12.5, fontWeight: 600, capitalize: true, textTransform: 'capitalize',
                                background: activeTab === tab ? 'rgba(139,92,246,0.15)' : 'transparent',
                                border: `1px solid ${activeTab === tab ? 'rgba(139,92,246,0.3)' : 'transparent'}`,
                                color: activeTab === tab ? '#c4b5fd' : 'var(--text-muted)',
                                borderBottom: 'none',
                            }}>{tab === 'tasks' ? '✅ Tasks' : tab === 'chat' ? '💬 Chat' : '📁 Files'}</button>
                        ))}
                    </div>

                    {/* Tasks */}
                    {activeTab === 'tasks' && (
                        <div className="card card-p">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                                {TASKS.map((task, i) => (
                                    <motion.div key={task.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                                        style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-faint)' }}>
                                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: STATUS_COLORS[task.status], flexShrink: 0 }} />
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontSize: 13, fontWeight: 600, color: task.status === 'Done' ? 'var(--text-muted)' : 'var(--text-primary)', textDecoration: task.status === 'Done' ? 'line-through' : 'none' }}>{task.title}</div>
                                            <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 2 }}>Assigned: {task.assigned} · Due: {task.due}</div>
                                        </div>
                                        <span style={{ fontSize: 9.5, fontWeight: 700, padding: '2px 8px', borderRadius: 100, background: `${PRIORITY_COLORS[task.priority]}12`, color: PRIORITY_COLORS[task.priority], border: `1px solid ${PRIORITY_COLORS[task.priority]}25` }}>{task.priority}</span>
                                        <span style={{ fontSize: 9.5, fontWeight: 600, padding: '2px 8px', borderRadius: 100, background: `${STATUS_COLORS[task.status]}12`, color: STATUS_COLORS[task.status] }}>{task.status}</span>
                                    </motion.div>
                                ))}
                            </div>
                            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: 12, fontSize: 12 }}>
                                <Plus size={13} /> Add Task
                            </button>
                        </div>
                    )}

                    {/* Chat */}
                    {activeTab === 'chat' && (
                        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column', gap: 12, maxHeight: 340, overflowY: 'auto' }}>
                                {messages.map((msg, i) => (
                                    <div key={i} style={{ display: 'flex', gap: 9 }}>
                                        <span style={{ fontSize: 22, flexShrink: 0 }}>{msg.avatar}</span>
                                        <div>
                                            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>{msg.from} · {msg.time}</div>
                                            <div style={{ fontSize: 13, color: 'var(--text-primary)', background: 'rgba(255,255,255,0.04)', padding: '9px 12px', borderRadius: '4px 12px 12px 12px', border: '1px solid var(--border-faint)' }}>{msg.msg}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div style={{ padding: '12px 14px', borderTop: '1px solid var(--border-subtle)', display: 'flex', gap: 10 }}>
                                <input value={newMsg} onChange={e => setNewMsg(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSendMsg()}
                                    placeholder="Message the team..." style={{ flex: 1, padding: '9px 13px', borderRadius: 10, border: '1px solid rgba(139,92,246,0.2)', background: 'rgba(255,255,255,0.04)', color: 'var(--text-primary)', fontSize: 13, outline: 'none' }} />
                                <button onClick={handleSendMsg} className="btn btn-primary" style={{ padding: '9px 16px' }}>
                                    <Send size={13} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Files */}
                    {activeTab === 'files' && (
                        <div className="card card-p">
                            {[
                                { name: 'TechFest_Posters_v3.zip', size: '24.2 MB', type: 'Design', by: 'Priya', time: '2m ago' },
                                { name: 'Stage_Backdrop_Draft.fig', size: '8.6 MB', type: 'Design', by: 'Rahul', time: '1h ago' },
                                { name: 'Event_Script_Reel.txt', size: '12 KB', type: 'Text', by: 'Sneha', time: '3h ago' },
                                { name: 'Registration_Chatbot.json', size: '2.4 KB', type: 'Code', by: 'Arjun', time: '5h ago' },
                            ].map((f, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-faint)', marginBottom: 8 }}>
                                    <div style={{ fontSize: 22 }}>{f.type === 'Design' ? '🎨' : f.type === 'Code' ? '💻' : '📝'}</div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)' }}>{f.name}</div>
                                        <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{f.size} · by {f.by} · {f.time}</div>
                                    </div>
                                    <button className="btn btn-secondary" style={{ fontSize: 10.5, padding: '5px 10px' }}>Download</button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
