'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import FloatingEffects from '../components/FloatingEffect';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const loggedIn = localStorage.getItem('loggedIn');
      if (!loggedIn) router.push('/');
    }
  }, [router]);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const loggedIn = localStorage.getItem('loggedIn');
      if (!loggedIn) router.push('/');
    }
  }, [router]);

  useEffect(() => {
    const bgMusic = new Audio('/music.mp3');
    bgMusic.loop = true;
    setAudio(bgMusic);
  }, []);

  const toggleMusic = () => {
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setMusicPlaying(!musicPlaying);
  };

  return (
    <div className="relative overflow-hidden w-full min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8 bg-gradient-to-br from-pink-300 via-rose-200 to-pink-100">
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-pink-200/30 to-white/20 pointer-events-none animate-pulse"></div>

      <FloatingEffects />

      <button
        onClick={toggleMusic}
        className="absolute top-6 right-6 bg-gradient-to-r from-red-400 to-pink-500 text-white px-5 py-3 rounded-full shadow-2xl hover:shadow-pink-400/50 hover:scale-105 transition-all backdrop-blur-md font-semibold z-20"
      >
        {musicPlaying ? '🔇 Pause Music' : '🎵 Play Music'}
      </button>

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut', type: "spring", stiffness: 80 }}
        className="relative z-10"
      >
        <motion.h1
          animate={{ 
            textShadow: [
              "0 0 20px rgba(255,20,147,0.5)",
              "0 0 40px rgba(255,105,180,0.8)",
              "0 0 20px rgba(255,20,147,0.5)",
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-red-600 via-pink-500 to-red-600 bg-clip-text text-transparent mb-6"
        >
          Happy Birthday, My Dearest Anu Buddy💖
        </motion.h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1.5 }}
        className="relative z-10 backdrop-blur-sm bg-white/30 rounded-3xl p-6 mb-10 border-2 border-pink-300 shadow-xl"
      >
        <p className="text-xl sm:text-lg md:text-xl lg:text-2xl text-pink-800 max-w-2xl leading-relaxed font-semibold">
          You are the sparkle in every moment ✨<br />
          Today is all about celebrating *you* — your smile, your kindness, your magic, your love. 💞
        </p>
      </motion.div>

      <motion.button
        whileHover={{ 
          scale: 1.15, 
          boxShadow: "0 15px 50px rgba(255, 20, 147, 0.5)"
        }}
        whileTap={{ scale: 0.95 }}
        onClick={() => router.push('/memories')}
        transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        className="relative bg-gradient-to-r from-red-500 via-pink-500 to-red-500 text-white px-10 py-4 rounded-full font-bold text-xl shadow-2xl hover:shadow-pink-500/50 transition-all overflow-hidden group z-10"
      >
        <motion.span 
          className="relative z-10"
          animate={{ rotate: [0, -2, 2, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          🎁 See our Beautiful journey
        </motion.span>
        <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-red-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 text-pink-700 font-semibold text-base sm:text-lg backdrop-blur-sm bg-white/40 px-6 py-3 rounded-full border border-pink-300 shadow-lg"
      >
        Made with 💖 by Someone Who Loves You
      </motion.p>
    </div>
  );
}
