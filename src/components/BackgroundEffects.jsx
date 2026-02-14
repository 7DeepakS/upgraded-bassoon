import { motion } from 'framer-motion';

const FloatingHeart = ({ delay, x, size }) => (
    <motion.div
        initial={{ y: "110vh", opacity: 0, x }}
        animate={{
            y: "-10vh",
            opacity: [0, 0.5, 0],
            rotate: [0, 45, -45, 0]
        }}
        transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            delay,
            ease: "linear"
        }}
        className="fixed pointer-events-none select-none text-red-400/20"
        style={{ fontSize: size }}
    >
        ❤️
    </motion.div>
);

export default function BackgroundEffects() {
    const hearts = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        delay: Math.random() * 20,
        x: `${Math.random() * 100}vw`,
        size: `${10 + Math.random() * 30}px`
    }));

    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden">
            {hearts.map(heart => (
                <FloatingHeart key={heart.id} {...heart} />
            ))}
        </div>
    );
}
