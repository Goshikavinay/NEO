import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Heart, Dog } from 'lucide-react';

const InteractiveNeo = () => {
    const [barks, setBarks] = useState([]);
    const [interactionCount, setInteractionCount] = useState(0);

    const handleBark = () => {
        const newBark = {
            id: Date.now(),
            x: Math.random() * 80 - 40, // Random x offset
            y: Math.random() * -50 - 50, // Random y offset (upwards)
            text: ['WOOF!', 'BARK!', 'YIP!', 'ARH-WOOO!'][Math.floor(Math.random() * 4)]
        };

        setBarks(prev => [...prev, newBark]);
        setInteractionCount(prev => prev + 1);

        // Remove bark after animation
        setTimeout(() => {
            setBarks(prev => prev.filter(b => b.id !== newBark.id));
        }, 1000);
    };

    return (
        <section className="py-20 flex flex-col items-center justify-center relative overflow-hidden bg-neo-black text-neo-cream">
            <div className="absolute inset-0 pointer-events-none opacity-5">
                <Dog size={400} className="text-neo-red absolute -right-20 -bottom-20 rotate-12" />
            </div>

            <motion.div
                className="relative z-10 text-center"
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <h3 className="text-3xl font-serif font-bold text-neo-cream mb-6">
                    Say Hi to Neo
                </h3>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleBark}
                    className="bg-neo-red text-neo-cream px-10 py-4 rounded-full text-xl font-bold tracking-widest shadow-lg flex items-center gap-3 mx-auto"
                >
                    <Heart size={24} className="fill-neo-cream" />
                    Love Neo!
                </motion.button>

                <p className="mt-4 text-neo-cream/60 font-medium">
                    Neo received {interactionCount} loves today!
                </p>

                {/* Flying Barks */}
                <AnimatePresence>
                    {barks.map(bark => (
                        <motion.div
                            key={bark.id}
                            initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                            animate={{ opacity: [1, 0], x: bark.x, y: bark.y, scale: 1.5 }}
                            exit={{ opacity: 0 }}
                            className="absolute left-1/2 top-1/2 pointer-events-none text-2xl font-bold text-neo-red font-serif"
                        >
                            {bark.text}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </section>
    );
};

export default InteractiveNeo;
