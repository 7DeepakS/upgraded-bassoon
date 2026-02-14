import { motion } from 'framer-motion';

export default function BigHeart() {
  return (
    <div className="flex items-center justify-center my-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 2, -2, 0]
        }}
        transition={{
          scale: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          },
          rotate: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        className="cursor-pointer relative"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg
          width="140"
          height="120"
          viewBox="0 0 200 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-xl md:w-[180px] md:h-[160px]"
        >
          <path
            d="M100 180C100 180 0 110 0 50C0 20 25 0 50 0C65 0 85 10 100 25C115 10 135 0 150 0C175 0 200 20 200 50C200 110 100 180 100 180Z"
            fill="url(#heartGradient)"
          />
          <defs>
            <linearGradient id="heartGradient" x1="0" y1="0" x2="200" y2="180" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ff4d6d" />
              <stop offset="1" stopColor="#ff0054" />
            </linearGradient>
          </defs>
        </svg>

        <motion.div
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
          className="absolute -top-6 -right-6 text-2xl"
        >
          ✨
        </motion.div>
      </motion.div>
    </div>
  );
}
