import { motion } from 'framer-motion';

export default function LoveCard() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 md:p-12 text-center max-w-lg mx-auto shadow-2xl relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#ff4d6d] to-[#ff0054]"></div>

            {/* Funny Animated Character: Heart with Sunglasses */}
            <motion.div
                animate={{
                    y: [0, -10, 0],
                    rotate: [-5, 5, -5]
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="mb-8 relative inline-block"
            >
                <svg
                    width="120"
                    height="110"
                    viewBox="0 0 200 180"
                    className="drop-shadow-lg"
                >
                    <path
                        d="M100 180C100 180 0 110 0 50C0 20 25 0 50 0C65 0 85 10 100 25C115 10 135 0 150 0C175 0 200 20 200 50C200 110 100 180 100 180Z"
                        fill="#ff4d6d"
                    />
                    {/* Sunglasses */}
                    <rect x="40" y="45" width="50" height="30" rx="15" fill="#333" />
                    <rect x="110" y="45" width="50" height="30" rx="15" fill="#333" />
                    <rect x="90" y="55" width="20" height="5" fill="#333" />
                    {/* Reflections */}
                    <rect x="50" y="50" width="15" height="5" rx="2" fill="white" opacity="0.3" />
                    <rect x="120" y="50" width="15" height="5" rx="2" fill="white" opacity="0.3" />
                </svg>

                {/* Funny Bowtie */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-3xl"
                >
                    🎀
                </motion.div>
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4 script-font text-[#ff0054]">
                My Dearest Love,
            </h2>

            <div className="flex flex-col items-center gap-6 mb-8">
                <img
                    src="/bunny.gif"
                    alt="Funny Bunny"
                    className="w-48 h-48 md:w-64 md:h-64 object-contain rounded-2xl shadow-inner bg-white/10 p-2"
                />
                <p className="text-lg md:text-xl text-[#590d22] max-w-sm mt-4 leading-relaxed italic">
                    "Every day with you is a new adventure filled with love and laughter. Thank you for being my constant source of happiness. You're my favorite person, today and always."
                </p>
                <p className="text-lg font-bold mt-2 text-[#ff0054] script-font">
                    Forever Yours ❤️
                </p>

                <div className="mt-6 md:mt-8 w-full max-w-sm mx-auto overflow-hidden rounded-xl shadow-lg border-2 border-[#ffb3c1] bg-black">
                    <video
                        className="w-full h-auto aspect-video object-contain"
                        controls
                        muted
                        autoPlay
                        loop
                        playsInline
                    >
                        <source src="/val.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                    <p className="text-[10px] md:text-xs text-[#ff4d6d] py-1.5 md:py-2 bg-[#fff1f3] font-medium">
                        Our Special Moment ❤️
                    </p>
                </div>
            </div>

            <div className="flex justify-center gap-4 mb-8">
                <span className="text-3xl">💝</span>
                <span className="text-3xl">🥂</span>
                <span className="text-3xl">🎁</span>
            </div>

            <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-sm italic text-[#ff4d6d]"
            >
                Click anywhere to celebrate again!
            </motion.p>
        </motion.div>
    );
}
