import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Community from './pages/Community';
import VoiceAssistant from './pages/VoiceAssistant';
import Scraper from './pages/Scraper';
import SchemeFinder from './pages/SchemeFinder';
import VibeCoder from './pages/VibeCoder';
import AgentBuilder from './pages/AgentBuilder';
import Events from './pages/Events';
import Loans from './pages/Loans';
import CollabWorkspace from './pages/CollabWorkspace';
import ResponsibleAI from './pages/ResponsibleAI';
import Profile from './pages/Profile';
import CodeStudio from './pages/CodeStudio';
import WebsiteBuilder from './pages/WebsiteBuilder';
import Templates from './pages/Templates';
import Login from './pages/Login';
import useStore from './store/useStore';
import { Mic } from 'lucide-react';

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -6 }}
    transition={{ duration: 0.18 }}
    style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}
  >
    {children}
  </motion.div>
);

function App() {
  const { isAuthenticated } = useStore();

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <Router>
      <div className="app-container app-bg" style={{ position: 'relative' }}>
        <Sidebar />
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
          <AnimatePresence mode="wait">
            <Routes>
              {/* Core */}
              <Route path="/" element={<PageWrapper><Dashboard /></PageWrapper>} />
              <Route path="/vibe" element={<PageWrapper><VibeCoder /></PageWrapper>} />
              <Route path="/community" element={<PageWrapper><Community /></PageWrapper>} />
              <Route path="/voice" element={<PageWrapper><VoiceAssistant /></PageWrapper>} />
              <Route path="/finder" element={<PageWrapper><SchemeFinder /></PageWrapper>} />
              <Route path="/agents" element={<PageWrapper><AgentBuilder /></PageWrapper>} />
              <Route path="/scraper" element={<PageWrapper><Scraper /></PageWrapper>} />

              {/* Campus Pages — All Live */}
              <Route path="/events" element={<PageWrapper><Events /></PageWrapper>} />
              <Route path="/appmaker" element={<PageWrapper><AgentBuilder /></PageWrapper>} />
              <Route path="/resources" element={<PageWrapper><Loans /></PageWrapper>} />
              <Route path="/collab" element={<PageWrapper><CollabWorkspace /></PageWrapper>} />
              <Route path="/responsible" element={<PageWrapper><ResponsibleAI /></PageWrapper>} />
              <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
              <Route path="/code" element={<PageWrapper><CodeStudio /></PageWrapper>} />
              <Route path="/website" element={<PageWrapper><WebsiteBuilder /></PageWrapper>} />
              <Route path="/templates" element={<PageWrapper><Templates /></PageWrapper>} />
              <Route path="/apps" element={<PageWrapper><AgentBuilder /></PageWrapper>} />
              <Route path="/settings" element={<PageWrapper><Profile /></PageWrapper>} />
            </Routes>
          </AnimatePresence>
        </main>

        {/* Global Voice AI Orb */}
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{
            position: 'fixed', bottom: 28, right: 28,
            width: 58, height: 58, borderRadius: '50%',
            background: 'radial-gradient(circle, #8b5cf6 0%, #6d28d9 100%)',
            boxShadow: '0 0 40px rgba(139,92,246,0.55), inset 0 0 15px rgba(255,255,255,0.15)',
            zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer'
          }}
          onClick={() => window.location.href = '/voice'}
          title="Campus Voice AI"
        >
          <Mic size={22} color="white" />
        </motion.div>
      </div>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#0a0f1e',
            color: '#f1f5f9',
            border: '1px solid rgba(139,92,246,0.2)',
            borderRadius: 12,
            fontSize: 13,
          },
          success: { iconTheme: { primary: '#8b5cf6', secondary: '#0a0f1e' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#0a0f1e' } },
        }}
      />
    </Router>
  );
}

export default App;
