import React, { useState, useRef } from 'react';
import { Upload, X, Camera, FilePlus, Image, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LiveCamera from './LiveCamera';

const MemoryUploader = ({ onUpload, isDashboard = false }) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const [showMetaModal, setShowMetaModal] = useState(false);
    const [isCaptureOptionsOpen, setIsCaptureOptionsOpen] = useState(false);
    const [pendingFiles, setPendingFiles] = useState([]);
    const [currentFileIndex, setCurrentFileIndex] = useState(0);
    const [meta, setMeta] = useState({ caption: '', location: '' });
    const [isDetectingLocation, setIsDetectingLocation] = useState(false);
    const [cameraMode, setCameraMode] = useState(null); // 'photo' | 'video' | null

    const fileInputRef = useRef(null);
    const allFileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        const files = Array.from(e.dataTransfer.files);
        handleFiles(files);
    };

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files);
        handleFiles(files);
    };

    const getGeoLocation = () => {
        return new Promise((resolve) => {
            if (!navigator.geolocation) {
                resolve('Unknown Location');
                return;
            }

            setIsDetectingLocation(true);
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    try {
                        const { latitude, longitude } = position.coords;
                        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`);
                        const data = await response.json();
                        const city = data.address.city || data.address.town || data.address.village || 'Nearby Area';
                        const country = data.address.country || '';
                        resolve(`${city}${country ? ', ' + country : ''}`);
                    } catch (error) {
                        resolve('A Secret Spot');
                    } finally {
                        setIsDetectingLocation(false);
                    }
                },
                () => {
                    setIsDetectingLocation(false);
                    resolve('A Secret Spot');
                },
                { timeout: 5000 }
            );
        });
    };

    const compressImage = (base64Str, maxWidth = 1200, quality = 0.7) => {
        return new Promise((resolve) => {
            const img = new window.Image();
            img.src = base64Str;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > maxWidth) {
                    height = (maxWidth / width) * height;
                    width = maxWidth;
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.onerror = () => resolve(base64Str); // Fallback to original
        });
    };

    const handleFiles = async (files) => {
        const newPendingFiles = [];
        const detectedLocation = await getGeoLocation();

        for (const file of files) {
            const reader = new FileReader();
            await new Promise((resolve) => {
                reader.onloadend = async () => {
                    let src = reader.result;
                    if (file.type.startsWith('image/')) {
                        try {
                            src = await compressImage(src);
                        } catch (e) {
                            console.error("Compression failed", e);
                        }
                    }
                    newPendingFiles.push({
                        src: src,
                        name: file.name,
                        type: file.type,
                        defaultCaption: file.name.split('.')[0]
                    });
                    resolve();
                };
                reader.readAsDataURL(file);
            });
        }

        if (newPendingFiles.length > 0) {
            setPendingFiles(newPendingFiles);
            setCurrentFileIndex(0);
            setMeta({
                caption: newPendingFiles[0].defaultCaption,
                location: detectedLocation
            });
            setShowMetaModal(true);
        }
    };

    const handleCameraCapture = async (captured) => {
        const detectedLocation = await getGeoLocation();
        let src = captured.src;
        if (captured.type.startsWith('image/')) {
            src = await compressImage(src);
        }
        const newFile = {
            src: src,
            name: captured.name,
            type: captured.type,
            defaultCaption: captured.name.split('.')[0]
        };
        setPendingFiles([newFile]);
        setCurrentFileIndex(0);
        setMeta({
            caption: newFile.defaultCaption,
            location: detectedLocation
        });
        setCameraMode(null);
        setShowMetaModal(true);
    };

    const confirmUpload = () => {
        try {
            const currentFile = pendingFiles[currentFileIndex];
            if (!currentFile) return;

            const isVideo = currentFile.type.startsWith('video/');
            const isImage = currentFile.type.startsWith('image/');

            onUpload({
                id: Date.now().toString(36) + '-' + Math.random().toString(36).substr(2, 9),
                src: currentFile.src,
                type: isVideo ? 'video' : isImage ? 'image' : 'file',
                caption: meta.caption || currentFile.name,
                location: meta.location,
                fileName: currentFile.name,
                fileType: currentFile.type
            });

            if (currentFileIndex < pendingFiles.length - 1) {
                const nextIndex = currentFileIndex + 1;
                setCurrentFileIndex(nextIndex);
                setMeta(prev => ({
                    ...prev,
                    caption: pendingFiles[nextIndex].defaultCaption
                }));
            } else {
                setShowMetaModal(false);
                setPendingFiles([]);
                setCurrentFileIndex(0);
                setMeta({ caption: '', location: '' });
            }
        } catch (error) {
            console.error("Confirm upload error", error);
            // Hide alert as requested, but log it
            setShowMetaModal(false);
        }
    };

    const uploadAll = () => {
        try {
            const memoriesToUpload = pendingFiles.slice(currentFileIndex);
            const batch = memoriesToUpload.map((file, idx) => {
                const isVideo = file.type.startsWith('video/');
                const isImage = file.type.startsWith('image/');
                return {
                    id: Date.now().toString(36) + '-' + Math.random().toString(36).substr(2, 9) + '-' + idx,
                    src: file.src,
                    type: isVideo ? 'video' : isImage ? 'image' : 'file',
                    caption: file.defaultCaption,
                    location: meta.location,
                    fileName: file.name,
                    fileType: file.type
                };
            });

            onUpload(batch);

            setShowMetaModal(false);
            setPendingFiles([]);
            setCurrentFileIndex(0);
        } catch (e) {
            setShowMetaModal(false);
        }
    };

    const content = (
        <>
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
                    {!isDashboard && (
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-neo-red text-center md:text-left">
                            Admin Vault
                        </h2>
                    )}
                    <div className="flex flex-wrap justify-center gap-4">
                        <div className="relative">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsCaptureOptionsOpen(!isCaptureOptionsOpen);
                                }}
                                className="bg-neo-red text-neo-cream px-6 py-3 rounded-2xl flex items-center gap-2 hover:scale-105 transition-transform font-bold shadow-lg"
                            >
                                <Camera size={20} />
                                <span>Capture Memory</span>
                            </button>

                            <AnimatePresence>
                                {isCaptureOptionsOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute top-full left-0 mt-4 flex flex-col bg-neo-black border-2 border-neo-red rounded-2xl overflow-hidden z-50 shadow-2xl min-w-[200px]"
                                    >
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setCameraMode('photo');
                                                setIsCaptureOptionsOpen(false);
                                            }}
                                            className="px-6 py-4 hover:bg-neo-red/20 text-left text-sm border-b border-neo-red/10 flex items-center gap-3"
                                        >
                                            <Image size={16} className="text-neo-red" />
                                            <span>Open Camera (Photo)</span>
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setCameraMode('video');
                                                setIsCaptureOptionsOpen(false);
                                            }}
                                            className="px-6 py-4 hover:bg-neo-red/20 text-left text-sm flex items-center gap-3"
                                        >
                                            <Film size={16} className="text-neo-red" />
                                            <span>Open Camera (Video)</span>
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <button
                            onClick={(e) => { e.stopPropagation(); allFileInputRef.current?.click(); }}
                            className="bg-neo-cream text-neo-black px-6 py-3 rounded-2xl flex items-center gap-2 hover:scale-105 transition-transform font-bold shadow-lg border-2 border-neo-red/20"
                        >
                            <FilePlus size={20} />
                            <span>Vault Any File</span>
                        </button>
                    </div>
                </div>
            </div>

            <input type="file" ref={allFileInputRef} className="opacity-0 absolute pointer-events-none -z-10" accept="*/*" multiple onChange={handleFileSelect} />
            <input type="file" ref={fileInputRef} className="opacity-0 absolute pointer-events-none -z-10" accept="image/*,video/*" multiple onChange={handleFileSelect} />

            <AnimatePresence>
                {cameraMode && (
                    <LiveCamera
                        mode={cameraMode}
                        onCapture={handleCameraCapture}
                        onClose={() => setCameraMode(null)}
                    />
                )}
            </AnimatePresence>

            <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => fileInputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`cursor-pointer border-2 border-dashed rounded-[3rem] ${isDashboard ? 'h-60' : 'h-80'} flex flex-col items-center justify-center transition-all duration-500 ${isDragOver ? 'border-neo-red bg-neo-red/10 scale-105' : 'border-neo-cream/20 hover:border-neo-red/50 hover:bg-neo-cream/5'}`}
            >
                <div className="relative mb-6">
                    <div className="bg-neo-red text-neo-cream p-6 rounded-full animate-bounce">
                        <Upload size={32} />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-neo-cream text-neo-black p-1.5 rounded-full border-2 border-neo-red">
                        <Image size={14} className="fill-neo-black" />
                    </div>
                    <div className="absolute -bottom-2 -left-2 bg-neo-cream text-neo-black p-1.5 rounded-full border-2 border-neo-red">
                        <Film size={14} className="fill-neo-black" />
                    </div>
                </div>
                <p className="text-neo-cream text-xl font-serif italic mb-2">Drop your Neo memories here</p>
                <p className="text-neo-cream/40 text-sm font-sans tracking-widest uppercase">Images, Videos, or Files</p>
            </motion.div>

            <AnimatePresence>
                {showMetaModal && (
                    <div className="fixed inset-0 bg-neo-black/95 backdrop-blur-md z-[200] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-neo-cream p-8 rounded-[3rem] shadow-2xl max-w-lg w-full border-4 border-neo-red relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Upload size={140} className="text-neo-red rotate-12" />
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-3xl font-serif font-bold text-neo-red mb-2 italic">Classify Memory</h3>
                                <p className="text-neo-black/40 text-sm mb-8 font-sans tracking-widest uppercase">Add context to this archive</p>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-neo-black/60 text-xs uppercase tracking-widest mb-2 font-bold ml-1">Rename Memory</label>
                                        <input
                                            type="text"
                                            placeholder="Enter a title..."
                                            value={meta.caption}
                                            onChange={(e) => setMeta({ ...meta, caption: e.target.value })}
                                            className="w-full bg-white border-2 border-neo-red/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-neo-red transition-all text-neo-black font-medium shadow-inner"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-neo-black/60 text-xs uppercase tracking-widest mb-2 font-bold ml-1 italic">Location</label>
                                        <div className="w-full bg-white/50 border-2 border-dashed border-neo-red/10 rounded-2xl px-6 py-4 text-neo-black/60 font-medium flex items-center gap-2">
                                            <div className={`w-2 h-2 rounded-full ${isDetectingLocation ? 'bg-neo-red animate-pulse' : 'bg-green-500'}`}></div>
                                            {meta.location || 'Unknown Venue'}
                                        </div>
                                    </div>

                                    <div className="pt-2">
                                        <div className="flex justify-between text-[10px] text-neo-black/40 font-black uppercase tracking-widest mb-2">
                                            <span>Batch Progress</span>
                                            <span>{currentFileIndex + 1} of {pendingFiles.length}</span>
                                        </div>
                                        <div className="h-1.5 bg-neo-black/5 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-neo-red transition-all duration-300"
                                                style={{ width: `${((currentFileIndex + 1) / pendingFiles.length) * 100}%` }}
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-4 flex flex-col gap-3">
                                        <div className="flex gap-4">
                                            <button onClick={() => { setShowMetaModal(false); setPendingFiles([]); }} className="flex-1 bg-neo-black/5 text-neo-black font-bold py-4 rounded-2xl hover:bg-neo-black/10 transition-colors uppercase tracking-widest text-[10px]">Discard All</button>
                                            <button onClick={confirmUpload} className="flex-[2] bg-neo-red text-neo-cream font-bold py-4 rounded-2xl hover:scale-105 active:scale-95 transition-all uppercase tracking-widest text-[10px] shadow-lg shadow-neo-red/20">Archive Current</button>
                                        </div>
                                        {pendingFiles.length > 1 && (
                                            <button onClick={uploadAll} className="w-full bg-neo-black text-neo-cream font-bold py-4 rounded-2xl hover:bg-neo-black/90 transition-all uppercase tracking-widest text-[10px]">
                                                Archive Remaining ({pendingFiles.length - currentFileIndex})
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );

    if (isDashboard) return content;

    return (
        <section id="upload" className="py-20 px-4 bg-neo-black text-neo-cream border-t-8 border-neo-red/20 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
            {content}
        </section>
    );
};

export default MemoryUploader;
