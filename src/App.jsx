import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Hero from './components/home/Hero'
import StoriesBar from './components/home/StoriesBar'
import MemoryUploader from './components/upload/MemoryUploader'
import BentoGrid from './components/gallery/BentoGrid'
import ChatSystem from './components/interaction/ChatSystem'
import AdminDashboard from './components/admin/AdminDashboard'
import { Trash2, RefreshCw, X, LogOut } from 'lucide-react'

// Default dummy memories
const INITIAL_MEMORIES = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1000&auto=format&fit=crop',
    caption: 'Playtime!',
    type: 'image',
    likes: 12,
    comments: [{ id: 101, text: 'So cute!', timestamp: Date.now() }],
    location: 'Neo Park'
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=1000&auto=format&fit=crop',
    caption: 'Sleepy head',
    type: 'image',
    likes: 8,
    comments: [],
    location: 'Dreamland'
  },
];

function App() {
  const [memories, setMemories] = useState(() => {
    try {
      const saved = localStorage.getItem('neo-memories');
      if (saved === null) return INITIAL_MEMORIES;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : INITIAL_MEMORIES;
    } catch (e) {
      return INITIAL_MEMORIES;
    }
  });

  const [stories, setStories] = useState(() => {
    try {
      const saved = localStorage.getItem('neo-stories');
      if (saved === null) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  });

  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('neo-messages');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [theme, setTheme] = useState(() => localStorage.getItem('neo-theme') || 'neo');
  const [language, setLanguage] = useState(() => localStorage.getItem('neo-lang') || 'en');
  const [aboutNeo, setAboutNeo] = useState(() => localStorage.getItem('neo-about') || 'Life is measured in tail wags, belly rubs, and the paw prints left on our hearts. Welcome to Neo’s world.');

  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem('neo-admin') === 'true');
  const [isPromptOpen, setIsPromptOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [adminView, setAdminView] = useState('dashboard'); // 'dashboard' or 'public'

  useEffect(() => {
    // Apply theme class to document element for global CSS variables
    const root = document.documentElement;
    root.className = `theme-${theme}`;
  }, [theme]);

  useEffect(() => {
    sessionStorage.setItem('neo-admin', isAdmin);
  }, [isAdmin]);

  const saveData = (m, s, msg, t, l, a) => {
    try {
      localStorage.setItem('neo-memories', JSON.stringify(m !== undefined ? m : memories));
      localStorage.setItem('neo-stories', JSON.stringify(s !== undefined ? s : stories));
      localStorage.setItem('neo-messages', JSON.stringify(msg !== undefined ? msg : messages));
      localStorage.setItem('neo-theme', t || theme);
      localStorage.setItem('neo-lang', l || language);
      localStorage.setItem('neo-about', a || aboutNeo);
    } catch (e) {
      if (e.name === 'QuotaExceededError') {
        console.warn("Vault Full! Some memories might not be saved.");
      }
    }
  };

  useEffect(() => {
    saveData();
  }, [memories, stories, messages, theme, language, aboutNeo]);

  const t = {
    en: {
      vault: "Neo Vault",
      admin: "Admin Universe",
      dash: "Dashboard",
      about: "About Neo",
      settings: "Settings",
      logout: "Logout",
      clear: "Clear Vault",
      capture: "Capture Memory",
      vaultAny: "Vault Any File",
      back: "Back to Site",
      backBtn: "Back",
      rename: "Rename Memory",
      delete: "Delete Memory",
      confirmDelete: "Delete this permanently?",
      noMemories: "No memories yet. Upload some above!",
      manageStories: "Manage Stories",
      addStory: "Add New Story",
      currentMemories: "Current Memories",
      quickTip: "Use Settings to change site theme or language!",
      mailbox: "Neo's Mailbox",
      messageNeo: "Message Neo...",
      goodestBoy: "The Goodest Boy",
      archives: "Archives Below",
      adminActive: "Admin Active",
      visualTheme: "Visual Theme",
      languageLabel: "Language",
      aboutSectionEditor: "About Neo (Public Content)",
      vaultNewMemory: "Vault New Memory",
      warnClear: "⚠️ WARNING: This will permanently delete EVERY memory and story in the vault. Proceed?"
    },
    hi: {
      vault: "नियो वॉल्ट",
      admin: "एडमिन यूनिवर्स",
      dash: "डैशबोर्ड",
      about: "नियो के बारे में",
      settings: "सेटिंग्स",
      logout: "लॉगआउट",
      clear: "सब साफ़ करें",
      capture: "याद कैप्चर करें",
      vaultAny: "फ़ाइल वॉल्ट करें",
      back: "वेबसाइट पर वापस",
      backBtn: "पीछे",
      rename: "नाम बदलें",
      delete: "हटाएं",
      confirmDelete: "क्या आप इसे हमेशा के लिए हटाना चाहते हैं?",
      noMemories: "अभी कोई यादें नहीं हैं। ऊपर अपलोड करें!",
      manageStories: "स्टोरीज़ प्रबंधित करें",
      addStory: "नई स्टोरी जोड़ें",
      currentMemories: "वर्तमान यादें",
      quickTip: "थीम या भाषा बदलने के लिए सेटिंग्स का उपयोग करें!",
      mailbox: "नियो का मेलबॉक्स",
      messageNeo: "नियो को संदेश भेजें...",
      goodestBoy: "सबसे अच्छा लड़का",
      archives: "नीचे पुरालेख",
      adminActive: "व्यवस्थापक सक्रिय",
      visualTheme: "दृश्य थीम",
      languageLabel: "भाषा",
      aboutSectionEditor: "नियो के बारे में (सार्वजनिक सामग्री)",
      vaultNewMemory: "नया मेमोरी वॉल्ट",
      warnClear: "⚠️ चेतावनी: यह वॉल्ट में मौजूद हर याद और कहानी को स्थायी रूप से हटा देगा। क्या आप आगे बढ़ना चाहते हैं?"
    },
    te: {
      vault: "నియో వాల్ట్",
      admin: "అడ్మిన్ యూనివర్స్",
      dash: "డాష్‌బోర్డ్",
      about: "నియో గురించి",
      settings: "సెట్టింగులు",
      logout: "లాగ్ అవుట్",
      clear: "అన్నీ క్లియర్ చేయండి",
      capture: "జ్ఞాపకాన్ని క్యాప్చర్ చేయండి",
      vaultAny: "ఫైల్‌ని భద్రపరచండి",
      back: "సైట్‌కి తిరిగి వెళ్లండి",
      backBtn: "వెనుకకు",
      rename: "పేరు మార్చండి",
      delete: "తొలగించు",
      confirmDelete: "దీన్ని శాశ్వతంగా తొలగించాలా?",
      noMemories: "ఇంకా జ్ఞాపకాలు లేవు. పైన అప్‌లోడ్ చేయండి!",
      manageStories: "స్టోరీలను నిర్వహించండి",
      addStory: "కొత్త స్టోరీని జోడించండి",
      currentMemories: "ప్రస్తుత జ్ఞాపకాలు",
      quickTip: "థీమ్ లేదా భాష మార్చడానికి సెట్టింగులను ఉపయోగించండి!",
      mailbox: "నియో మెయిల్ బాక్స్",
      messageNeo: "నియోకి సందేశం పంపండి...",
      goodestBoy: "మంచి అబ్బాయి",
      archives: "దిగువ ఆర్కైవ్స్",
      adminActive: "అడ్మిన్ యాక్టివ్",
      visualTheme: "విజువల్ థీమ్",
      languageLabel: "భాష",
      aboutSectionEditor: "నియో గురించి (పబ్లిక్ కంటెంట్)",
      vaultNewMemory: "కొత్త మెమరీని వాల్ట్ చేయండి",
      warnClear: "⚠️ హెచ్చరిక: ఇది వాల్ట్‌లోని ప్రతి జ్ఞాపకాన్ని మరియు స్టోరీని శాశ్వతంగా తొలగిస్తుంది. కొనసాగించాలా?"
    }
  }[language];

  // 24hr Auto-Expiry for Stories
  useEffect(() => {
    const expireStories = () => {
      const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;
      const now = Date.now();
      setStories(prev => {
        const filtered = prev.filter(s => (now - (s.timestamp || s.id)) < TWENTY_FOUR_HOURS);
        return filtered.length !== prev.length ? filtered : prev;
      });
    };

    expireStories();
    const interval = setInterval(expireStories, 60 * 60 * 1000); // Check every hour
    return () => clearInterval(interval);
  }, []);

  const handleUpload = (newMemory) => {
    try {
      const itemsToAdd = Array.isArray(newMemory) ? newMemory : [newMemory];
      const itemsWithExtras = itemsToAdd.map(item => ({
        ...item,
        likes: 0,
        comments: []
      }));

      setMemories(prev => {
        const updated = [...itemsWithExtras, ...prev];
        saveData(updated); // Save the COMPLETE updated list
        return updated;
      });
    } catch (e) {
      alert("Something went wrong with the upload. The file might be too large!");
    }
  };

  const handlePostStory = (story) => {
    const newStory = {
      ...story,
      timestamp: Date.now(),
      id: Date.now().toString(36) + '-' + Math.random().toString(36).substr(2, 9) // Unique ID
    };
    setStories(prev => {
      const updated = [newStory, ...prev].length > 20 ? [newStory, ...prev].slice(0, 20) : [newStory, ...prev];
      saveData(undefined, updated);
      return updated;
    });
  };

  const handleSendMessage = (msg) => {
    setMessages(prev => [msg, ...prev]);
  };

  const handleLike = (id) => {
    setMemories(prev => prev.map(m =>
      m.id === id ? { ...m, likes: (m.likes || 0) + 1 } : m
    ));
  };

  const handleComment = (id, text) => {
    const newComment = {
      id: Date.now(),
      text,
      timestamp: Date.now()
    };
    setMemories(prev => prev.map(m =>
      m.id === id ? { ...m, comments: [...(m.comments || []), newComment] } : m
    ));
  };

  const handleDeleteMemory = (id) => {
    setMemories(prev => {
      const updated = prev.filter(m => String(m.id) !== String(id));
      saveData(updated);
      return updated;
    });
  };

  const handleDeleteStory = (id) => {
    setStories(prev => {
      const updated = prev.filter(s => String(s.id) !== String(id));
      saveData(undefined, updated);
      return updated;
    });
  };

  const handleEditMemory = (id, updatedData) => {
    setMemories(prev => {
      const updated = prev.map(m => String(m.id) === String(id) ? { ...m, ...updatedData } : m);
      saveData(updated);
      return updated;
    });
  };

  const handleClearAll = () => {
    if (window.confirm(t.warnClear)) {
      setMemories([]);
      setStories([]);
      localStorage.setItem('neo-memories', '[]'); // Explicit empty array
      localStorage.setItem('neo-stories', '[]');
      setTimeout(() => window.location.reload(), 100);
    }
  };

  const handleRestoreDefaults = () => {
    if (window.confirm("Restore official Neo photos? This won't delete your photos, just add the originals back.")) {
      setMemories(prev => [...prev, ...INITIAL_MEMORIES]);
      saveData([...memories, ...INITIAL_MEMORIES]);
    }
  };

  const handleLogoClick = () => {
    if (isAdmin) {
      setIsAdmin(false);
    } else {
      setIsPromptOpen(true);
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password === 'VINNI@0206') {
      setIsAdmin(true);
      setAdminView('dashboard');
      setIsPromptOpen(false);
      setPassword('');
    } else {
      alert('Incorrect Code');
    }
  };

  const handleLogout = () => {
    saveData(); // Immediate save before reload
    setIsAdmin(false);
    setAdminView('public');
    sessionStorage.removeItem('neo-admin');
    setTimeout(() => {
      window.location.reload();
    }, 100); // Tiny delay to ensure storage writes finish
  };

  const getStorageUsage = () => {
    let total = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      total += ((localStorage.getItem(key).length + key.length) * 2);
    }
    return Math.min(Math.round((total / (5 * 1024 * 1024)) * 100), 100);
  };

  const storageUsage = getStorageUsage();

  return (
    <div className={`min-h-screen bg-neo-cream text-neo-black overflow-x-hidden relative theme-${theme} selection:bg-neo-red selection:text-white`}>
      <main className="container mx-auto px-6 md:px-12 pb-20">
        <Navbar
          onLogoClick={handleLogoClick}
          isAdmin={isAdmin}
          onAdminClick={() => setAdminView('dashboard')}
          labels={t}
        />

        {isAdmin && adminView === 'dashboard' ? (
          <AdminDashboard
            memories={memories}
            stories={stories}
            storageUsage={storageUsage}
            theme={theme}
            setTheme={(val) => { setTheme(val); saveData(undefined, undefined, undefined, val); }}
            language={language}
            setLanguage={(val) => { setLanguage(val); saveData(undefined, undefined, undefined, undefined, val); }}
            aboutNeo={aboutNeo}
            setAboutNeo={(val) => { setAboutNeo(val); saveData(undefined, undefined, undefined, undefined, undefined, val); }}
            onUpload={handleUpload}
            onDelete={handleDeleteMemory}
            onEdit={handleEditMemory}
            onPostStory={handlePostStory}
            onDeleteStory={handleDeleteStory}
            onClearAll={handleClearAll}
            onExitAdmin={() => setAdminView('public')}
            onLogout={handleLogout}
            labels={t}
          />
        ) : (
          <>
            <StoriesBar
              stories={stories}
              isAdmin={isAdmin}
              onPostStory={handlePostStory}
              onDeleteStory={handleDeleteStory}
            />

            <Hero
              memories={memories}
              aboutText={aboutNeo}
              labels={t}
            />

            <BentoGrid
              items={memories}
              isAdmin={isAdmin}
              onDelete={handleDeleteMemory}
              onEdit={handleEditMemory}
              onLike={handleLike}
              onComment={handleComment}
              labels={t}
            />

            <ChatSystem
              messages={messages}
              onSendMessage={handleSendMessage}
              isAdmin={isAdmin}
            />

            {isAdmin && (
              <div className="fixed bottom-8 left-8 z-[100] flex flex-col gap-4">
                <button
                  onClick={() => setAdminView('dashboard')}
                  className="flex items-center gap-2 px-6 py-3 bg-neo-red text-neo-cream rounded-full text-[10px] font-black uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all"
                >
                  <LogOut className="rotate-180" size={14} />
                  Back to Dashboard
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Password Modal */}
      {isPromptOpen && (
        <div className="fixed inset-0 bg-neo-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-neo-cream p-8 rounded-[2rem] shadow-2xl max-w-sm w-full border-4 border-neo-red relative">
            <button
              onClick={() => setIsPromptOpen(false)}
              className="absolute top-4 right-4 text-neo-red hover:scale-110 transition-transform font-bold"
            >
              ✕
            </button>
            <h3 className="text-2xl font-serif font-bold text-neo-red mb-6 text-center uppercase tracking-wider">Admin Access</h3>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <input
                type="password"
                placeholder="Enter Secret Code"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                className="w-full bg-white border-2 border-neo-red/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neo-red transition-colors text-center font-bold tracking-widest"
              />
              <button
                type="submit"
                className="w-full bg-neo-red text-neo-cream font-bold py-3 rounded-xl hover:scale-105 active:scale-95 transition-all uppercase tracking-widest text-sm shadow-lg"
              >
                Unlock Universe
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
