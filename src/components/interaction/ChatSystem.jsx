import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, Shield } from 'lucide-react';

const ChatSystem = ({ messages = [], onSendMessage, isAdmin }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isInboxOpen, setIsInboxOpen] = useState(false);
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        onSendMessage({
            id: Date.now(),
            text,
            sender: isAdmin ? 'Admin' : 'Guest',
            timestamp: Date.now()
        });
        setText('');
        setIsOpen(false);
    };

    return (
        <>
            {/* Floating Contact Trigger */}
            <div className="fixed bottom-8 left-8 z-[100] flex flex-col items-start gap-4">
                <AnimatePresence>
                    {isMenuOpen && !isAdmin && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.8 }}
                            className="flex flex-col gap-3 mb-2"
                        >
                            <a
                                href="https://wa.me/917032660489"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#25D366] text-white px-6 py-4 rounded-3xl shadow-xl flex items-center gap-3 hover:scale-105 transition-transform"
                            >
                                <svg size={20} viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                <span className="font-bold uppercase tracking-widest text-[10px]">WhatsApp Message</span>
                            </a>
                            <a
                                href="https://wa.me/917032660489"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-neo-black text-white px-6 py-4 rounded-3xl shadow-xl flex items-center gap-3 hover:scale-105 transition-transform"
                            >
                                <Send size={18} className="rotate-[-45deg]" />
                                <span className="font-bold uppercase tracking-widest text-[10px]">Direct Call</span>
                            </a>
                            <button
                                onClick={() => { setIsOpen(true); setIsMenuOpen(false); }}
                                className="bg-neo-red text-white px-6 py-4 rounded-3xl shadow-xl flex items-center gap-3 hover:scale-105 transition-transform"
                            >
                                <MessageSquare size={18} />
                                <span className="font-bold uppercase tracking-widest text-[10px]">Message Neo</span>
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                        if (isAdmin) {
                            setIsInboxOpen(true);
                        } else {
                            setIsMenuOpen(!isMenuOpen);
                        }
                    }}
                    className={`p-5 rounded-full shadow-2xl flex items-center gap-3 ${isAdmin ? 'bg-neo-black text-neo-red border-2 border-neo-red' : 'bg-neo-red text-white'}`}
                >
                    {isAdmin ? <Shield size={24} /> : (isMenuOpen ? <X size={24} /> : <MessageSquare size={24} />)}
                    <span className="font-bold uppercase tracking-widest text-xs">
                        {isAdmin ? "Neo's Mailbox" : (isMenuOpen ? 'Close Menu' : 'Contact Neo')}
                    </span>
                    {isAdmin && messages.length > 0 && (
                        <span className="absolute -top-1 -right-1 w-6 h-6 bg-white text-neo-black rounded-full flex items-center justify-center text-[10px] font-black border-2 border-neo-red">{messages.length}</span>
                    )}
                </motion.button>
            </div>

            {/* Guest Chat Modal */}
            <AnimatePresence>
                {isOpen && !isAdmin && (
                    <div className="fixed inset-0 z-[200] bg-neo-black/60 backdrop-blur-sm flex items-end md:items-center justify-center p-4">
                        <motion.div
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 100, opacity: 0 }}
                            className="bg-neo-cream w-full max-w-md rounded-[3rem] overflow-hidden shadow-2xl border-4 border-neo-red"
                        >
                            <div className="p-8 bg-neo-red text-white flex justify-between items-center">
                                <div>
                                    <h3 className="text-2xl font-serif font-bold">Message Neo</h3>
                                    <p className="text-[10px] opacity-70 uppercase tracking-widest">Only the family will see this</p>
                                </div>
                                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/20 rounded-full"><X size={20} /></button>
                            </div>
                            <div className="p-8">
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <textarea
                                        value={text}
                                        onChange={(e) => setText(e.target.value)}
                                        placeholder="Type your message here..."
                                        className="w-full h-32 bg-white border-2 border-neo-red/10 rounded-2xl p-4 focus:outline-none focus:border-neo-red transition-all resize-none"
                                    />
                                    <button
                                        type="submit"
                                        className="w-full bg-neo-red text-white py-4 rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all"
                                    >
                                        <Send size={18} /> Send Message
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Admin Inbox Modal */}
            <AnimatePresence>
                {isInboxOpen && isAdmin && (
                    <div className="fixed inset-0 z-[200] bg-neo-black/90 backdrop-blur-md flex items-center justify-center p-4">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-neo-cream w-full max-w-2xl h-[80vh] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-neo-red flex flex-col"
                        >
                            <div className="p-8 bg-neo-black text-neo-red flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <Shield size={24} />
                                    <div>
                                        <h3 className="text-2xl font-serif font-bold text-white">Mailbox Vault</h3>
                                        <p className="text-[10px] text-neo-red uppercase tracking-widest font-black">Private incoming messages</p>
                                    </div>
                                </div>
                                <button onClick={() => setIsInboxOpen(false)} className="p-2 hover:bg-white/10 rounded-full text-white"><X size={20} /></button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-white/50">
                                {messages.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center opacity-20">
                                        <MessageSquare size={64} />
                                        <p className="font-serif italic mt-4">No messages yet...</p>
                                    </div>
                                ) : (
                                    messages.map(msg => (
                                        <div key={msg.id} className="bg-white p-6 rounded-3xl border-2 border-neo-red/5 shadow-sm relative group">
                                            <div className="text-[10px] font-black uppercase tracking-widest text-neo-red mb-2">From: {msg.sender}</div>
                                            <p className="text-neo-black font-medium">{msg.text}</p>
                                            <div className="text-[10px] text-neo-black/30 mt-4">{new Date(msg.timestamp).toLocaleString()}</div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ChatSystem;
