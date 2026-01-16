import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Trash2, Edit2, MapPin, Heart, MessageCircle, Download, Send, X } from 'lucide-react';
import React, { useState } from 'react';

const BentoGrid = ({ items, isAdmin, onDelete, onEdit, onLike, onComment, labels = {} }) => {
    const [activeCommentId, setActiveCommentId] = useState(null);
    const [commentText, setCommentText] = useState('');

    const gridLabels = labels || {
        rename: "Rename Memory",
        delete: "Delete Memory",
        confirmDelete: "Delete this permanently?",
        noMemories: "No memories yet. Upload some above!"
    };

    const handleDownload = async (src, fileName) => {
        try {
            const response = await fetch(src);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName || 'neo-memory';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed', error);
        }
    };

    const submitComment = (id) => {
        if (!commentText.trim()) return;
        onComment(id, commentText);
        setCommentText('');
    };

    return (
        <section id="memories" className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {items && items.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
                        {items.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                                className={`
                                    group relative overflow-hidden rounded-[2rem] bg-white shadow-lg
                                    ${index % 4 === 0 ? 'md:col-span-2' : ''}
                                    ${index % 5 === 0 ? 'lg:row-span-2' : ''}
                                `}
                            >
                                {/* Social Interaction Floating Bar */}
                                <div className="absolute top-6 right-6 z-40 flex flex-col gap-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 translate-x-0 md:translate-x-4 md:group-hover:translate-x-0">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); onLike(item.id); }}
                                        className="bg-white/90 backdrop-blur-md text-neo-black p-4 rounded-3xl hover:bg-neo-red hover:text-white transition-all shadow-2xl flex flex-col items-center gap-1 group/btn"
                                    >
                                        <Heart size={20} className={item.likes > 0 ? 'fill-neo-red text-neo-red' : ''} />
                                        <span className="text-[10px] font-bold">{item.likes || 0}</span>
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setActiveCommentId(activeCommentId === item.id ? null : item.id); }}
                                        className="bg-white/90 backdrop-blur-md text-neo-black p-4 rounded-3xl hover:bg-neo-black hover:text-white transition-all shadow-2xl flex flex-col items-center gap-1"
                                    >
                                        <MessageCircle size={20} />
                                        <span className="text-[10px] font-bold">{item.comments?.length || 0}</span>
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleDownload(item.src, item.caption); }}
                                        className="bg-white/90 backdrop-blur-md text-neo-black p-4 rounded-3xl hover:bg-green-600 hover:text-white transition-all shadow-2xl"
                                    >
                                        <Download size={20} />
                                    </button>
                                </div>

                                {/* Media Display */}
                                <div className="w-full h-full relative cursor-pointer" onClick={() => setActiveCommentId(activeCommentId === item.id ? null : item.id)}>
                                    {item.type === 'video' ? (
                                        <div className="w-full h-full relative">
                                            <video
                                                src={item.src}
                                                className="w-full h-full object-cover"
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                                onClick={(e) => {
                                                    e.currentTarget.muted = !e.currentTarget.muted;
                                                }}
                                            />
                                            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/50 text-white text-[8px] px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 pointer-events-none uppercase tracking-widest font-bold">
                                                Tap video for sound
                                            </div>
                                        </div>
                                    ) : item.type === 'file' ? (
                                        <div className="w-full h-full flex flex-col items-center justify-center bg-neo-black/5 p-8 text-center">
                                            <FileText size={80} className="text-neo-red mb-4" />
                                            <p className="text-neo-black font-serif text-xl truncate w-full px-4 font-bold">{item.fileName || 'Archive'}</p>
                                            <span className="text-neo-black/40 text-[10px] uppercase tracking-[0.3em] mt-4 font-bold">Neo Vault Item</span>
                                        </div>
                                    ) : (
                                        <img
                                            src={item.src}
                                            alt={item.caption}
                                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                        />
                                    )}

                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neo-black/90 via-neo-black/20 to-transparent p-8">
                                        <div className="flex flex-col gap-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                            <p className="text-neo-cream font-serif text-3xl font-bold drop-shadow-2xl">{item.caption}</p>
                                            {item.location && (
                                                <div className="flex items-center gap-2 text-neo-cream/80 text-[10px] uppercase tracking-[0.25em] font-sans font-black">
                                                    <MapPin size={12} className="text-neo-red fill-neo-red" />
                                                    <span>{item.location}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {activeCommentId === item.id && (
                                        <motion.div
                                            initial={{ y: '100%' }}
                                            animate={{ y: 0 }}
                                            exit={{ y: '100%' }}
                                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                                            className="absolute inset-0 bg-neo-cream z-50 flex flex-col overflow-hidden"
                                        >
                                            <div className="p-6 border-b-2 border-neo-red/10 flex justify-between items-center bg-white/50">
                                                <h4 className="font-serif font-bold text-neo-red text-xl italic">Neo's Mailbox</h4>
                                                <button onClick={() => setActiveCommentId(null)} className="p-2 hover:bg-neo-red/10 rounded-full text-neo-red">
                                                    <X size={20} />
                                                </button>
                                            </div>

                                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                                {item.comments?.length === 0 ? (
                                                    <div className="h-full flex flex-col items-center justify-center text-neo-black/30 text-center gap-4">
                                                        <MessageCircle size={48} className="opacity-10" />
                                                        <p className="font-serif italic text-lg">Send Neo some love...</p>
                                                    </div>
                                                ) : (
                                                    item.comments?.map(comment => (
                                                        <div key={comment.id} className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-neo-red/5">
                                                            <p className="text-neo-black text-sm leading-relaxed">{comment.text}</p>
                                                            <span className="text-[10px] text-neo-black/30 font-bold uppercase tracking-widest block mt-2">
                                                                {new Date(comment.timestamp).toLocaleDateString()}
                                                            </span>
                                                        </div>
                                                    ))
                                                )}
                                            </div>

                                            <div className="p-6 bg-white border-t-2 border-neo-red/10">
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        placeholder="Message Neo..."
                                                        value={commentText}
                                                        onChange={(e) => setCommentText(e.target.value)}
                                                        onKeyDown={(e) => e.key === 'Enter' && submitComment(item.id)}
                                                        className="w-full bg-neo-cream border-2 border-neo-red/10 rounded-2xl px-6 py-4 pr-14 focus:outline-none focus:border-neo-red transition-all text-sm font-medium"
                                                    />
                                                    <button
                                                        onClick={() => submitComment(item.id)}
                                                        className="absolute right-2 top-2 bottom-2 aspect-square bg-neo-red text-neo-cream rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg"
                                                    >
                                                        <Send size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* DEFINITIVE ADMIN CONTROLS */}
                                {isAdmin && (
                                    <div className="absolute top-6 left-6 z-[100] flex gap-3">
                                        <button
                                            onPointerDown={(e) => { e.stopPropagation(); }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                console.log('Bento Edit Clicked', item.id);
                                                const newCaption = window.prompt(gridLabels.rename + ':', item.caption);
                                                if (newCaption !== null) {
                                                    const newLocation = window.prompt("Update Location:", item.location);
                                                    if (newLocation !== null) {
                                                        onEdit(item.id, { caption: newCaption, location: newLocation });
                                                    }
                                                }
                                            }}
                                            className="bg-neo-cream text-neo-black w-14 h-14 rounded-full hover:bg-neo-red hover:text-neo-cream transition-all shadow-2xl border-2 border-neo-red/20 active:scale-90 flex items-center justify-center cursor-pointer pointer-events-auto z-[100]"
                                            title={gridLabels.rename}
                                        >
                                            <Edit2 size={24} />
                                        </button>
                                        <button
                                            onPointerDown={(e) => { e.stopPropagation(); }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                console.log('Bento Delete Clicked', item.id);
                                                if (window.confirm(gridLabels.confirmDelete)) onDelete(item.id);
                                            }}
                                            className="bg-neo-red text-neo-cream w-14 h-14 rounded-full hover:shadow-neo-red/50 transition-all shadow-2xl active:scale-90 flex items-center justify-center cursor-pointer pointer-events-auto z-[100]"
                                            title={gridLabels.delete}
                                        >
                                            <Trash2 size={24} />
                                        </button>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="py-20 text-center">
                        <p className="font-serif italic text-neo-black/40 text-xl">{gridLabels.noMemories}</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default BentoGrid;
