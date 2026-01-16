import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ memories = [], mood = 'Happy', treats = 0, onGiveTreat, aboutText, labels = {} }) => {
    const reelItems = memories.length > 0 ? [...memories, ...memories] : []; // Duplicate for infinite effect
    const defaultAbout = "Life is measured in tail wags, belly rubs, and the paw prints left on our hearts. Welcome to Neo’s world.";

    return (
        <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center text-center pt-10 overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-full opacity-5 pointer-events-none">
                <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-neo-red)_0%,_transparent_70%)]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10"
            >
                <span className="text-neo-red text-sm uppercase tracking-[0.4em] mb-4 block font-bold">
                    {labels.goodestBoy || 'The Goodest Boy'}
                </span>
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
                    <h1 className="text-[8rem] md:text-[14rem] leading-none font-serif font-bold text-neo-red neo-text-shadow mix-blend-multiply select-none">
                        NEO
                    </h1>

                    <motion.div
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 5 }}
                        whileHover={{ rotate: 0, scale: 1.1 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 260, damping: 20 }}
                        className="w-32 h-32 md:w-48 md:h-48 rounded-[2.5rem] border-8 border-neo-red overflow-hidden shadow-[0_20px_50px_rgba(185,28,28,0.3)] bg-neo-cream relative group"
                    >
                        <img
                            src="/neo.jpg"
                            alt="Neo Profile"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                        />
                        <div className="absolute inset-0 bg-neo-red/10 group-hover:bg-transparent transition-colors" />
                    </motion.div>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-8 max-w-lg mx-auto relative z-10"
            >
                <p className="text-neo-black text-xl opacity-80 font-medium leading-relaxed font-serif italic">
                    "{aboutText || defaultAbout}"
                </p>
            </motion.div>

            {/* Dynamic Memory Reel */}
            {memories.length > 0 && (
                <div className="mt-20 w-screen relative">
                    <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-neo-cream to-transparent z-10" />
                    <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-neo-cream to-transparent z-10" />

                    <motion.div
                        className="flex gap-6 px-6"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            repeat: Infinity,
                            duration: 30,
                            ease: "linear"
                        }}
                    >
                        {reelItems.map((item, idx) => (
                            <div
                                key={`${item.id}-${idx}`}
                                className="flex-shrink-0 w-64 h-80 rounded-[2rem] overflow-hidden border-2 border-neo-red/10 shadow-xl bg-white"
                            >
                                {item.type === 'video' ? (
                                    <video
                                        src={item.src}
                                        className="w-full h-full object-cover"
                                        autoPlay muted loop playsInline
                                    />
                                ) : (
                                    <img
                                        src={item.src}
                                        className="w-full h-full object-cover"
                                        alt=""
                                    />
                                )}
                            </div>
                        ))}
                    </motion.div>
                </div>
            )}

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="mt-12 opacity-50 flex flex-col items-center gap-2"
            >
                <span className="text-neo-red text-[10px] uppercase tracking-[0.3em] font-black">
                    {labels.archives || 'Archives Below'}
                </span>
                <div className="w-px h-12 bg-gradient-to-b from-neo-red to-transparent" />
            </motion.div>
        </section>
    );
};

export default Hero;
