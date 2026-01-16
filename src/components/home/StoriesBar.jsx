import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, ChevronLeft, ChevronRight } from 'lucide-react';

const StoriesBar = ({ stories = [], isAdmin, onPostStory, onDeleteStory }) => {
    const [selectedStoryIndex, setSelectedStoryIndex] = useState(null);
    const [showPreview, setShowPreview] = useState(false);
    const [previewFile, setPreviewFile] = useState(null);

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setPreviewFile({
                src: reader.result,
                type: file.type.startsWith('video/') ? 'video' : 'image'
            });
            setShowPreview(true);
        };
        reader.readAsDataURL(file);
    };

    const postStory = () => {
        onPostStory({
            id: Date.now(),
            ...previewFile,
            timestamp: Date.now()
        });
        setShowPreview(false);
        setPreviewFile(null);
    };

    return (
        <div className="py-8 px-4 max-w-7xl mx-auto">
            <div className="mb-6 flex items-center gap-4">
                <h2 className="text-3xl font-serif font-bold text-neo-black italic">Neo's Stories</h2>
                <div className="h-0.5 flex-1 bg-neo-red/10 rounded-full"></div>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {/* Admin Add Story Button */}
                {isAdmin && (
                    <div className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer group">
                        <label
                            htmlFor="story-upload-input"
                            className="relative w-20 h-20 rounded-full border-2 border-dashed border-neo-red flex items-center justify-center bg-white group-hover:bg-neo-red/5 transition-colors cursor-pointer"
                        >
                            <Plus size={24} className="text-neo-red" />
                        </label>
                        <input
                            id="story-upload-input"
                            type="file"
                            className="hidden"
                            accept="image/*,video/*"
                            onChange={handleFileSelect}
                        />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-neo-red">Post Story</span>
                    </div>
                )}

                {/* Story Items */}
                {stories.map((story, index) => (
                    <motion.div
                        key={story.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedStoryIndex(index)}
                        className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer"
                    >
                        <div className="relative group">
                            <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-neo-red to-orange-400">
                                <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-neo-cream">
                                    {story.type === 'video' ? (
                                        <video src={story.src} className="w-full h-full object-cover" />
                                    ) : (
                                        <img src={story.src} className="w-full h-full object-cover" alt="" />
                                    )}
                                </div>
                            </div>
                            {isAdmin && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (window.confirm('Delete this story?')) onDeleteStory(story.id);
                                    }}
                                    className="absolute -top-1 -right-1 p-2 bg-neo-red text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-[100] cursor-pointer"
                                >
                                    <X size={12} />
                                </button>
                            )}
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-neo-black/60">STORY</span>
                    </motion.div>
                ))}
            </div>

            {/* Story Preview Modal (Admin) */}
            <AnimatePresence>
                {showPreview && (
                    <div className="fixed inset-0 z-[300] bg-neo-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4">
                        <div className="relative w-full max-w-md aspect-[9/16] rounded-[3rem] overflow-hidden border-4 border-neo-red shadow-2xl">
                            {previewFile.type === 'video' ? (
                                <video src={previewFile.src} className="w-full h-full object-cover" autoPlay muted loop />
                            ) : (
                                <img src={previewFile.src} className="w-full h-full object-cover" alt="" />
                            )}
                            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-neo-black/80 to-transparent">
                                <div className="flex gap-4">
                                    <button onClick={() => setShowPreview(false)} className="flex-1 py-4 bg-white/10 text-white rounded-2xl font-bold uppercase tracking-widest text-xs">Cancel</button>
                                    <button onClick={postStory} className="flex-[2] py-4 bg-neo-red text-white rounded-2xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-neo-red/40">Post to Stories</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </AnimatePresence>

            {/* Story Full Screen Viewer */}
            <AnimatePresence>
                {selectedStoryIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[400] bg-neo-black flex items-center justify-center"
                    >
                        <button onClick={() => setSelectedStoryIndex(null)} className="absolute top-8 right-8 z-[410] text-white p-2 hover:bg-white/10 rounded-full">
                            <X size={32} />
                        </button>

                        <div className="relative w-full max-w-lg aspect-[9/16] bg-black">
                            {/* Progress Bars */}
                            <div className="absolute top-4 inset-x-4 flex gap-1 z-[410]">
                                {stories.map((_, i) => (
                                    <div key={i} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                                        <div className={`h-full bg-white transition-all duration-[5000ms] ease-linear ${i === selectedStoryIndex ? 'w-full' : (i < selectedStoryIndex ? 'w-full' : 'w-0')}`} />
                                    </div>
                                ))}
                            </div>

                            {stories[selectedStoryIndex].type === 'video' ? (
                                <video src={stories[selectedStoryIndex].src} className="w-full h-full object-contain" autoPlay playsInline onEnded={() => {
                                    if (selectedStoryIndex < stories.length - 1) setSelectedStoryIndex(selectedStoryIndex + 1);
                                    else setSelectedStoryIndex(null);
                                }} />
                            ) : (
                                <img src={stories[selectedStoryIndex].src} className="w-full h-full object-contain" alt="" />
                            )}

                            {/* Navigation */}
                            <div className="absolute inset-y-0 left-0 w-1/4" onClick={() => selectedStoryIndex > 0 && setSelectedStoryIndex(selectedStoryIndex - 1)} />
                            <div className="absolute inset-y-0 right-0 w-3/4" onClick={() => {
                                if (selectedStoryIndex < stories.length - 1) setSelectedStoryIndex(selectedStoryIndex + 1);
                                else setSelectedStoryIndex(null);
                            }} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default StoriesBar;
