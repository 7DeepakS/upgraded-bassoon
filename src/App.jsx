import BigHeart from './components/BigHeart';
import ValentineProposal from './components/ValentineProposal';
import BackgroundEffects from './components/BackgroundEffects';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center p-4">
      <BackgroundEffects />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="z-10 flex flex-col items-center justify-center w-full max-w-4xl"
      >
        <div className="text-center mb-4 px-2">
          <h3 className="script-font text-2xl md:text-5xl text-[#ff4d6d] mb-2 md:mb-4">
            Hey Gorgeous...
          </h3>
          <h1 className="text-3xl md:text-7xl font-bold text-[#590d22] mb-4 md:mb-8 leading-tight">
            Happy Valentine's Day!
          </h1>
        </div>

        <BigHeart />

        <div className="w-full mt-4 flex justify-center">
          <ValentineProposal />
        </div>

        <footer className="mt-16 opacity-40 text-sm italic">
          Made with ❤️ just for you
        </footer>
      </motion.div>
    </div>
  );
}

export default App;
