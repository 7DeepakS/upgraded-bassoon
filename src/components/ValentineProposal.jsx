import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import LoveCard from './LoveCard';

export default function ValentineProposal() {
    const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
    const [isAccepted, setIsAccepted] = useState(false);
    const [noCount, setNoCount] = useState(0);
    const containerRef = useRef(null);

    const handleNoHover = () => {
        if (isAccepted) return;

        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const maxX = rect.width - 100;
        const maxY = rect.height - 50;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        setNoButtonPos({ x: randomX - rect.width / 2 + 50, y: randomY - rect.height / 2 + 25 });
        setNoCount(prev => prev + 1);
    };

    const handleYes = () => {
        setIsAccepted(true);
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff4d6d', '#ff758f', '#ffb3c1', '#ffffff']
        });
    };

    const noPhrases = [
        "No",
        "Are you sure?",
        "Really sure?",
        "Think again!",
        "Last chance!",
        "Surely not?",
        "You might regret this!",
        "Give it another thought!",
        "Is that your final answer?",
        "You're breaking my heart ;(",
    ];

    return (
        <div
            ref={containerRef}
            className="relative flex flex-col items-center justify-center min-h-[350px] md:min-h-[400px] w-full max-w-2xl mx-auto p-4 md:p-10 mt-6 md:mt-10 mb-8"
        >
            <AnimatePresence mode="wait">
                {!isAccepted ? (
                    <motion.div
                        key="propose"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="text-center w-full glass-card p-6 md:p-10"
                    >
                        <h2 className="text-2xl md:text-5xl font-bold mb-8 text-[#590d22] px-2">
                            Will you be my Valentine? 🌹
                        </h2>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 min-h-[150px] relative">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="btn-primary text-lg md:text-xl px-8 md:px-10 py-3 md:py-4 z-10"
                                onClick={handleYes}
                                style={{ fontSize: `${Math.min(18 + noCount * 4, 80)}px` }}
                            >
                                Yes!
                            </motion.button>

                            <motion.button
                                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                                onMouseEnter={handleNoHover}
                                onClick={handleNoHover}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="btn-outline text-lg md:text-xl px-8 md:px-10 py-3 md:py-4 absolute md:relative z-0"
                            >
                                {noPhrases[Math.min(noCount, noPhrases.length - 1)]}
                            </motion.button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        className="w-full"
                        onClick={() => {
                            confetti({
                                particleCount: 50,
                                spread: 60,
                                origin: { y: 0.8 }
                            });
                        }}
                    >
                        <LoveCard />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
