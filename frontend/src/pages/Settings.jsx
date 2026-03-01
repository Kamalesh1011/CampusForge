import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, User, Bell, Shield, CreditCard, Palette, Globe, Cpu, Save, ChevronRight } from 'lucide-react';
import Header from '../components/Header';
import useStore from '../store/useStore';

const SECTIONS = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'billing', label: 'Billing & Plan', icon: CreditCard },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'ai', label: 'AI Settings', icon: Cpu },
    { id: 'deployment', label: 'Deployment', icon: Globe },
];

export default function SettingsPage() {
    const { user } = useStore();
    const [active, setActive] = useState('profile');
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);

    return (
        <div className="flex-1 overflow-y-auto">
            <Header title="Settings" subtitle="Configure your OmniForge Nexus workspace" />
            <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Sidebar */}
                    <div className="card p-3">
                        {SECTIONS.map(s => (
                            <button
                                key={s.id}
                                onClick={() => setActive(s.id)}
                                className={`sidebar-item w-full mb-0.5 ${active === s.id ? 'active' : ''}`}
                            >
                                <s.icon size={15} />
                                <span>{s.label}</span>
                                <ChevronRight size={12} className="ml-auto" />
                            </button>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-3 space-y-4">
                        {active === 'profile' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-6">
                                <h3 className="text-sm font-bold text-white mb-5">Profile Settings</h3>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                                        {user.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-white">{user.name}</p>
                                        <p className="text-xs text-slate-500">{user.plan} Plan • {user.org}</p>
                                        <button className="text-xs text-indigo-400 mt-1 hover:text-indigo-300">Change avatar</button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-medium text-slate-400 mb-1.5 block">Full Name</label>
                                        <input value={name} onChange={e => setName(e.target.value)} className="input-field" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-medium text-slate-400 mb-1.5 block">Email</label>
                                        <input value={email} onChange={e => setEmail(e.target.value)} className="input-field" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-medium text-slate-400 mb-1.5 block">Organization</label>
                                        <input defaultValue={user.org} className="input-field" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-medium text-slate-400 mb-1.5 block">Role</label>
                                        <input defaultValue={user.role} className="input-field" disabled />
                                    </div>
                                </div>
                                <button className="btn-primary mt-5 flex items-center gap-2 text-sm">
                                    <Save size={14} /> Save Changes
                                </button>
                            </motion.div>
                        )}

                        {active === 'billing' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-6">
                                <h3 className="text-sm font-bold text-white mb-5">Billing & Plan</h3>
                                <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/5 p-5 mb-5">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-lg font-bold text-white">Enterprise Plan</p>
                                            <p className="text-xs text-slate-400 mt-1">Unlimited apps, agents, and API calls</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-bold text-indigo-400">₹49,999</p>
                                            <p className="text-xs text-slate-500">/month</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-xs"><span className="text-slate-400">Credits Used</span><span className="text-white">{user.credits.toLocaleString()} / {user.totalCredits.toLocaleString()}</span></div>
                                    <div className="progress-bar"><div className="progress-bar-fill" style={{ width: `${(user.credits / user.totalCredits) * 100}%` }} /></div>
                                </div>
                            </motion.div>
                        )}

                        {active === 'ai' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-6">
                                <h3 className="text-sm font-bold text-white mb-5">AI Configuration</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs font-medium text-slate-400 mb-1.5 block">Default AI Model</label>
                                        <select className="input-field">
                                            <option>gpt-4o (Recommended)</option>
                                            <option>claude-3.5-sonnet</option>
                                            <option>deepseek-r1</option>
                                            <option>gemini-pro-1.5</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-medium text-slate-400 mb-1.5 block">Max Tokens per Build</label>
                                        <input type="number" defaultValue={128000} className="input-field" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-medium text-slate-400 mb-1.5 block">Temperature</label>
                                        <input type="range" min="0" max="1" step="0.1" defaultValue="0.7" className="w-full accent-indigo-500" />
                                    </div>
                                    <button className="btn-primary flex items-center gap-2 text-sm"><Save size={14} /> Save AI Config</button>
                                </div>
                            </motion.div>
                        )}

                        {!['profile', 'billing', 'ai'].includes(active) && (
                            <div className="card p-8 text-center">
                                <Settings size={32} className="text-slate-700 mx-auto mb-3" />
                                <p className="text-sm text-slate-500">Settings for <strong className="text-slate-300">{SECTIONS.find(s => s.id === active)?.label}</strong> coming soon</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
