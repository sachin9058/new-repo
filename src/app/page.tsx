'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (loggedIn === 'true') {
      router.push('/home');
    }
  }, [router]);

  // 🌸 Floating hearts background
  useEffect(() => {
    const container = document.createElement('div');
    container.className = 'hearts-container';
    document.body.appendChild(container);

    const createHeart = () => {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.animationDuration = 3 + Math.random() * 2 + 's';
      container.appendChild(heart);
      setTimeout(() => heart.remove(), 5000);
    };

    const interval = setInterval(createHeart, 400);
    return () => {
      clearInterval(interval);
      container.remove();
    };
  }, []);

  // 🎉 Confetti Animation
  const triggerConfetti = () => {
    const duration = 1.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 20, spread: 360, ticks: 60, zIndex: 1000 };

    const interval: ReturnType<typeof setInterval> = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      const particleCount = 5 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
        colors: ['#ff69b4', '#ff1493', '#ffc0cb', '#ffb6c1', '#ffffff'],
        shapes: ['heart' as confetti.Shape],
      });
    }, 200);
  };

  // 🔐 Handle Password Logic
    const handleLogin = () => {
    const SECRET = 'Anu@123'; // change password here
    if (password === SECRET) {
      triggerConfetti();
      setTimeout(() => {
        localStorage.setItem('loggedIn', 'true');
        router.push('/home');
      }, 1500);
    } else {
      setError('Incorrect password 💔');
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-300 via-rose-200 to-red-200 overflow-hidden">
      {/* Animated Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-pink-400/20 via-transparent to-white/30 animate-pulse"></div>
      
      {/* ❤️ Floating Hearts Style */}
      <style jsx>{`
        .heart {
          position: absolute;
          bottom: -20px;
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, #ff1493 0%, #ff69b4 100%);
          transform: rotate(45deg);
          animation: floatUp linear infinite;
          opacity: 0.8;
          filter: drop-shadow(0 0 8px rgba(255, 20, 147, 0.6));
        }
        .heart::before,
        .heart::after {
          content: '';
          position: absolute;
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, #ff1493 0%, #ff69b4 100%);
          border-radius: 50%;
        }
        .heart::before {
          top: -10px;
          left: 0;
        }
        .heart::after {
          left: -10px;
          top: 0;
        }
        @keyframes floatUp {
          0% {
            transform: translateY(0) rotate(45deg);
            opacity: 0.8;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) rotate(405deg);
            opacity: 0;
          }
        }
      `}</style>

      {/* 💌 Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, type: "spring", stiffness: 100 }}
        className="z-10 backdrop-blur-xl bg-white/40 border-2 border-pink-300 shadow-2xl rounded-3xl p-10 w-full max-w-md text-center relative overflow-hidden"
      >
        {/* Animated shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
        
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-5xl font-extrabold bg-gradient-to-r from-red-600 via-pink-500 to-red-600 bg-clip-text text-transparent mb-3 drop-shadow-lg"
        >
          💖 Welcome Madam ji 💖
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-pink-700 mb-8 italic text-lg font-medium"
        >
          Enter your secret key to unlock something special ✨
        </motion.p>

        <div className="relative mb-6">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(password.trim() !== '' ? true : false)}
            className="p-5 rounded-2xl text-lg w-full focus:outline-none focus:ring-4 focus:ring-pink-400/50 border-2 border-pink-300 bg-white/80 backdrop-blur-sm text-pink-600 text-center placeholder-pink-400 font-medium shadow-lg transition-all duration-300"
          />
          <motion.label
            initial={{ opacity: 1 }}
            animate={{
              opacity: isFocused ? 0 : 1,
              y: isFocused ? -10 : 0,
              scale: isFocused ? 0.95 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="absolute left-1/2 transform -translate-x-1/2 top-5 text-pink-400 pointer-events-none text-lg font-medium"
          >
            Your secret key...
          </motion.label>
        </div>

        <motion.button
          whileHover={{ scale: 1.08, boxShadow: "0 10px 40px rgba(255, 20, 147, 0.4)" }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogin}
          className="bg-gradient-to-r from-red-500 via-pink-500 to-red-500 text-white px-10 py-4 rounded-2xl hover:from-red-600 hover:via-pink-600 hover:to-red-600 transition-all shadow-xl w-full font-bold text-lg relative overflow-hidden group"
        >
          <span className="relative z-10">Unlock 💞</span>
          <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
        </motion.button>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-700 mt-4 font-semibold text-base"
          >
            {error}
          </motion.p>
        )}
      </motion.div>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
      `}</style>
    </div>
  );
}
