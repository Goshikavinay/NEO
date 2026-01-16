import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Edit2, LogOut, Layout, RefreshCw, Settings } from 'lucide-react';
import MemoryUploader from '../upload/MemoryUploader';

const AdminDashboard = ({
    memories,
    stories = [],
    storageUsage = 0,
    onUpload,
    onDelete,
    onEdit,
    onPostStory,
    onDeleteStory,
    onClearAll,
    onExitAdmin,
    onLogout,
    theme,
    setTheme,
    language,
    setLanguage,
    aboutNeo,
    setAboutNeo,
    labels = {}
}) => {
    const [activeTab, setActiveTab] = React.useState('content'); // 'content' or 'settings'
    const handleStoryUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            onPostStory({
                src: reader.result,
                type: file.type.startsWith('video/') ? 'video' : 'image'
            });
        };
        reader.readAsDataURL(file);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen pt-24 pb-12"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div className="flex items-center gap-6">
                    <div>
                        <h1 className="text-5xl font-serif font-bold text-neo-black italic">Admin Universe</h1>
                        <p className="text-[10px] text-neo-red uppercase tracking-[0.4em] mt-2 font-black">Management Console</p>
                    </div>
                    <div className="hidden lg:block bg-neo-black/5 p-4 rounded-2xl border border-neo-black/5">
                        <div className="flex justify-between text-[8px] font-black uppercase tracking-widest mb-1 text-neo-black/40">
                            <span>Vault Capacity</span>
                            <span className={storageUsage > 90 ? 'text-neo-red' : ''}>{storageUsage}% Full</span>
                        </div>
                        <div className="w-32 h-1 bg-neo-black/10 rounded-full overflow-hidden">
                            <div
                                className={`h-full transition-all duration-500 ${storageUsage > 90 ? 'bg-neo-red' : 'bg-neo-black'}`}
                                style={{ width: `${storageUsage}%` }}
                            />
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap gap-4">
                    <button
                        onClick={() => setActiveTab(activeTab === 'content' ? 'settings' : 'content')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'settings' ? 'bg-neo-red text-white' : 'bg-neo-black text-neo-cream hover:scale-105'}`}
                    >
                        {activeTab === 'settings' ? <Layout size={14} /> : <Settings size={14} />}
                        {activeTab === 'settings' ? labels.backBtn : labels.settings}
                    </button>
                    <button
                        onClick={onExitAdmin}
                        className="flex items-center gap-2 px-6 py-3 bg-neo-cream text-neo-black border-2 border-neo-black rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-neo-black hover:text-neo-cream transition-all shadow-lg"
                    >
                        {labels.back}
                    </button>
                    <button
                        onClick={onLogout}
                        className="flex items-center gap-2 px-6 py-3 bg-neo-red text-neo-cream rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all"
                    >
                        <LogOut size={14} />
                        {labels.logout}
                    </button>
                </div>
            </div>

            {activeTab === 'settings' ? (
                <div className="max-w-4xl mx-auto space-y-12">
                    {/* Theme & Language Card */}
                    <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-neo-black/5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div>
                                <h3 className="text-sm font-black uppercase tracking-[0.3em] text-neo-black/40 mb-6">{labels.visualTheme}</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {['neo', 'dark', 'light', 'glass'].map(t => (
                                        <button
                                            key={t}
                                            onClick={() => setTheme(t)}
                                            className={`py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest border-2 transition-all ${theme === t ? 'bg-neo-black text-neo-cream border-neo-black' : 'hover:border-neo-black/20 text-neo-black/40 border-transparent'}`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h3 className="text-sm font-black uppercase tracking-[0.3em] text-neo-black/40 mb-6">{labels.languageLabel}</h3>
                                <div className="grid grid-cols-1 gap-4">
                                    {[
                                        { id: 'en', label: 'English (Default)' },
                                        { id: 'hi', label: 'Hindi (हिंदी)' },
                                        { id: 'te', label: 'Telugu (తెలుగు)' }
                                    ].map(lang => (
                                        <button
                                            key={lang.id}
                                            onClick={() => setLanguage(lang.id)}
                                            className={`py-4 px-6 rounded-2xl text-left text-sm font-bold border-2 transition-all flex justify-between items-center ${language === lang.id ? 'bg-neo-red text-white border-neo-red' : 'hover:border-neo-red/20 text-neo-black/40 border-transparent'}`}
                                        >
                                            {lang.label}
                                            {language === lang.id && <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* About Section Editor */}
                    <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-neo-black/5">
                        <h3 className="text-sm font-black uppercase tracking-[0.3em] text-neo-black/40 mb-6">{labels.aboutSectionEditor}</h3>
                        <textarea
                            value={aboutNeo}
                            onChange={(e) => setAboutNeo(e.target.value)}
                            placeholder="Tell the world about Neo..."
                            className="w-full h-48 bg-neo-black/5 rounded-[2rem] p-8 text-xl font-serif italic text-neo-black focus:outline-none focus:ring-4 ring-neo-red/10 transition-all resize-none"
                        />
                        <p className="mt-4 text-[10px] text-neo-black/30 uppercase tracking-widest font-bold">This text appears in the center of the main page.</p>
                    </div>
                </div>
            ) : (
                <>
                    {/* Stories Management Section */}
                    <div className="mb-20 bg-white/50 p-8 rounded-[3rem] border-4 border-dashed border-neo-red/10">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h2 className="text-2xl font-serif font-bold text-neo-black">{labels.manageStories}</h2>
                                <p className="text-[10px] text-neo-black/40 uppercase tracking-widest font-bold">Latest 20 entries</p>
                            </div>
                            <label className="bg-neo-red text-neo-cream px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest cursor-pointer hover:scale-105 transition-transform">
                                {labels.addStory}
                                <input type="file" className="hidden" accept="image/*,video/*" onChange={handleStoryUpload} />
                            </label>
                        </div>
                        <div className="flex gap-6 overflow-x-auto pb-4">
                            {stories.map(story => (
                                <div key={story.id} className="relative group flex-shrink-0">
                                    <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-white shadow-lg relative">
                                        {story.type === 'video' ? (
                                            <video src={story.src} className="w-full h-full object-cover" />
                                        ) : (
                                            <img src={story.src} className="w-full h-full object-cover" alt="" />
                                        )}
                                        <div className="absolute bottom-2 inset-x-2 px-2 py-1 bg-neo-black/60 backdrop-blur-sm rounded-lg text-[8px] text-white font-bold text-center">
                                            {Math.round((Date.now() - (story.timestamp || story.id)) / (1000 * 60 * 60))}h ago
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => onDeleteStory(story.id)}
                                        className="absolute -top-2 -right-2 p-2 bg-neo-red text-white rounded-full shadow-lg opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity z-10"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            ))}
                            {stories.length === 0 && (
                                <div className="py-12 text-center w-full text-neo-black/20 font-serif italic">
                                    No stories yet...
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Upload Section */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-32">
                                <h2 className="text-[10px] uppercase tracking-[0.3em] font-black text-neo-black/40 mb-6 px-2 text-center lg:text-left">Vault New Memory</h2>
                                <div className="bg-neo-black rounded-[3rem] p-4 shadow-2xl">
                                    <MemoryUploader onUpload={onUpload} isDashboard={true} />
                                </div>
                                <div className="mt-8 p-6 bg-neo-cream rounded-[2rem] border-2 border-neo-black/5 text-center">
                                    <p className="text-[8px] text-neo-black/40 uppercase tracking-[0.2em] font-black mb-1">Quick Tip</p>
                                    <p className="text-[10px] text-neo-black/60 font-bold">Use Settings to change site theme or language!</p>
                                </div>
                            </div>
                        </div>

                        {/* Management Grid */}
                        <div className="lg:col-span-2" id="memories-grid">
                            <h2 className="text-[10px] uppercase tracking-[0.3em] font-black text-neo-black/40 mb-6 px-2">Current Memories ({memories.length})</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {memories.map(item => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white relative group"
                                    >
                                        <div className="aspect-square relative">
                                            {item.type === 'video' ? (
                                                <video src={item.src} className="w-full h-full object-cover" />
                                            ) : (
                                                <img src={item.src} className="w-full h-full object-cover" alt="" />
                                            )}
                                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neo-black/80 via-neo-black/40 to-transparent flex items-center justify-center pb-8 gap-4 opacity-100 transition-all duration-300 z-[100]">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        e.preventDefault();
                                                        console.log('Edit clicked for', item.id);
                                                        const newCaption = window.prompt(labels.rename + ':', item.caption);
                                                        if (newCaption !== null) {
                                                            const newLocation = window.prompt("Update Location:", item.location);
                                                            if (newLocation !== null) {
                                                                onEdit(item.id, { caption: newCaption, location: newLocation });
                                                            }
                                                        }
                                                    }}
                                                    className="p-4 bg-neo-cream text-neo-black rounded-full hover:bg-neo-red hover:text-white transition-all shadow-2xl active:scale-95 z-[100] cursor-pointer pointer-events-auto"
                                                    title={labels.rename}
                                                >
                                                    <Edit2 size={20} />
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        e.preventDefault();
                                                        console.log('Delete clicked for', item.id);
                                                        if (window.confirm(labels.confirmDelete)) onDelete(item.id);
                                                    }}
                                                    className="p-4 bg-neo-red text-white rounded-full hover:scale-110 transition-all shadow-2xl active:scale-95 z-[100] cursor-pointer pointer-events-auto"
                                                    title={labels.delete}
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <p className="font-serif italic text-neo-black truncate text-lg font-bold">{item.caption}</p>
                                            <div className="flex justify-between items-center mt-2">
                                                <span className="text-[9px] text-neo-black/40 font-black uppercase tracking-widest">
                                                    {item.type} • {item.location || 'The Universe'}
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </>
            )
            }
        </motion.div >
    );
};

export default AdminDashboard;
