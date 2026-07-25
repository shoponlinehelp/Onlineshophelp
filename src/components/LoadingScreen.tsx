import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { SHOP_DETAILS } from '../data/menuData';

interface LoadingScreenProps {
  language: Language;
  onFinish: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ language, onFinish }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onFinish, 600);
    }, 2500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-red-800 via-red-700 to-amber-900 text-white overflow-hidden p-6"
        >
          {/* Festive Mandala Background Effect */}
          <div className="absolute inset-0 opacity-15 pointer-events-none flex items-center justify-center">
            <div className="w-[500px] h-[500px] rounded-full border-4 border-dashed border-yellow-300 animate-[spin_40s_linear_infinite]" />
            <div className="absolute w-[360px] h-[360px] rounded-full border-2 border-yellow-400 animate-[spin_25s_linear_infinite_reverse]" />
          </div>

          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center text-center max-w-sm"
          >
            {/* Logo Image */}
            <div className="relative mb-6">
              <div className="absolute -inset-3 bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 rounded-3xl blur-md opacity-80 animate-pulse" />
              <img
                src="/logo.jpg"
                alt={SHOP_DETAILS.nameEn}
                referrerPolicy="no-referrer"
                className="relative w-40 h-40 md:w-48 md:h-48 rounded-3xl object-contain bg-red-950 p-1 border-4 border-yellow-400 shadow-2xl"
              />
            </div>

            {/* Title Reveal */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold tracking-tight text-amber-200 font-serif drop-shadow-md"
            >
              {language === 'hi' ? SHOP_DETAILS.nameHi : SHOP_DETAILS.nameEn}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-sm md:text-base text-amber-100/90 mt-2 font-medium"
            >
              {language === 'hi' ? 'कटेहरी बाज़ार, अम्बेडकर नगर' : 'Katehri Bazar, Ambedkar Nagar'}
            </motion.p>

            {/* Subtle loader bar */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, ease: 'linear' }}
              className="h-1 bg-yellow-400 rounded-full mt-6 w-48 shadow-lg shadow-yellow-500/50"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
