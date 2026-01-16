import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, RefreshCw, Circle, Square } from 'lucide-react';

const LiveCamera = ({ mode = 'photo', onCapture, onClose }) => {
    const videoRef = useRef(null);
    const mediaRecorderRef = useRef(null);
    const streamRef = useRef(null);
    const [isRecording, setIsRecording] = useState(false);
    const [isStarting, setIsStarting] = useState(true);
    const [error, setError] = useState(null);
    const [recordedChunks, setRecordedChunks] = useState([]);

    useEffect(() => {
        startCamera();
        return () => stopCamera();
    }, []);

    const startCamera = async () => {
        try {
            setIsStarting(true);
            setError(null);

            const constraints = {
                video: {
                    facingMode: 'environment', // Prefer rear camera on mobile
                    width: { ideal: 1920 },
                    height: { ideal: 1080 }
                },
                audio: mode === 'video'
            };

            const stream = await navigator.mediaDevices.getUserMedia(constraints);
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setIsStarting(false);
        } catch (err) {
            console.error("Camera access error:", err);
            setError("Cannot access camera. Please check your permissions.");
            setIsStarting(false);
        }
    };

    const stopCamera = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
    };

    const takePhoto = () => {
        const video = videoRef.current;
        if (!video) return;

        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        onCapture({
            src: dataUrl,
            type: 'image/jpeg',
            name: `neo_snap_${Date.now()}.jpg`
        });
    };

    const startRecording = () => {
        if (!streamRef.current) return;
        const mimeType = MediaRecorder.isTypeSupported('video/mp4')
            ? 'video/mp4'
            : (MediaRecorder.isTypeSupported('video/webm') ? 'video/webm' : '');

        setRecordedChunks([]);
        const recorder = new MediaRecorder(streamRef.current, { mimeType });
        mediaRecorderRef.current = recorder;

        recorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                setRecordedChunks((prev) => [...prev, event.data]);
            }
        };

        recorder.onstop = () => {
            const chunks = mediaRecorderRef.current.chunks || recordedChunks;
            const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
            const reader = new FileReader();
            reader.onloadend = () => {
                onCapture({
                    src: reader.result,
                    type: blob.type,
                    name: `neo_reel_${Date.now()}.${blob.type.split('/')[1] || 'webm'}`
                });
            };
            reader.readAsDataURL(blob);
        };

        recorder.start();
        setIsRecording(true);
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[500] bg-neo-black flex flex-col items-center justify-center p-4"
        >
            <div className="relative w-full max-w-2xl bg-black rounded-[3rem] overflow-hidden border-4 border-neo-red shadow-2xl flex flex-col">
                {/* Header */}
                <div className="absolute top-0 inset-x-0 p-6 flex justify-between items-center z-10 bg-gradient-to-b from-black/50 to-transparent">
                    <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${isRecording ? 'bg-neo-red animate-pulse' : 'bg-green-500'}`}></div>
                        <span className="text-white text-[10px] font-black uppercase tracking-widest">
                            {isRecording ? 'Recording Live' : 'Camera Ready'}
                        </span>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Video Feed */}
                <div className="relative flex-1 bg-neo-black flex items-center justify-center min-h-[400px]">
                    {error ? (
                        <div className="p-8 text-center">
                            <p className="text-neo-red font-serif italic mb-4">{error}</p>
                            <button onClick={startCamera} className="bg-neo-red text-white px-6 py-3 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center gap-2 mx-auto">
                                <RefreshCw size={16} /> Retry Access
                            </button>
                        </div>
                    ) : (
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            muted
                            className="w-full h-full object-cover"
                        />
                    )}

                    {isStarting && !error && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-neo-black">
                            <RefreshCw className="text-neo-red animate-spin mb-4" size={48} />
                            <p className="text-neo-cream/40 text-[10px] font-black uppercase tracking-widest">Ignition Engaged...</p>
                        </div>
                    )}
                </div>

                {/* Controls */}
                <div className="p-8 bg-neo-black flex flex-col items-center gap-6">
                    {mode === 'photo' ? (
                        <button
                            onClick={takePhoto}
                            disabled={isStarting || !!error}
                            className="w-20 h-20 rounded-full border-4 border-neo-red p-2 hover:scale-110 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                        >
                            <div className="w-full h-full rounded-full bg-white flex items-center justify-center shadow-lg">
                                <Camera size={32} className="text-neo-black" />
                            </div>
                        </button>
                    ) : (
                        <div className="flex items-center gap-8">
                            {!isRecording ? (
                                <button
                                    onClick={startRecording}
                                    disabled={isStarting || !!error}
                                    className="w-20 h-20 rounded-full border-4 border-white p-2 hover:scale-110 transition-all flex items-center justify-center"
                                >
                                    <div className="w-full h-full rounded-full bg-neo-red shadow-lg flex items-center justify-center">
                                        <Circle fill="currentColor" size={24} className="text-white" />
                                    </div>
                                </button>
                            ) : (
                                <button
                                    onClick={stopRecording}
                                    className="w-20 h-20 rounded-full border-4 border-white p-2 hover:scale-110 animate-pulse transition-all flex items-center justify-center"
                                >
                                    <div className="w-full h-full rounded bg-neo-red shadow-lg flex items-center justify-center">
                                        <Square fill="currentColor" size={24} className="text-white" />
                                    </div>
                                </button>
                            )}
                        </div>
                    )}

                    <p className="text-white/20 text-[10px] font-black uppercase tracking-widest text-center">
                        {mode === 'photo' ? 'Tap to snap memory' : (isRecording ? 'Tap to finish reel' : 'Tap to record reel')}
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

export default LiveCamera;
