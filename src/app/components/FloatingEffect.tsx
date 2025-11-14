'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

type Particle = {
  id: number;
  left: number;
  size: number;
  delay: number;
  opacity: number;
};

export default function FloatingEffects() {
  const [hearts, setHearts] = useState<Particle[]>([]);
  const [balloons, setBalloons] = useState<Particle[]>([]);
  const [windowHeight, setWindowHeight] = useState(1000); // Default fallback height

  useEffect(() => {
    // Set window height once mounted
    setWindowHeight(window.innerHeight);

    const newHearts: Particle[] = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 20 + Math.random() * 25,
      delay: Math.random() * 5,
      opacity: 0.6 + Math.random() * 0.4,
    }));
    setHearts(newHearts);

    const newBalloons: Particle[] = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 35 + Math.random() * 30,
      delay: Math.random() * 5,
      opacity: 0.7 + Math.random() * 0.3,
    }));
    setBalloons(newBalloons);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating Hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={`heart-${heart.id}`}
          className="absolute drop-shadow-2xl"
          style={{
            left: `${heart.left}%`,
            fontSize: heart.size,
            opacity: heart.opacity,
            filter: 'drop-shadow(0 0 20px rgba(255,20,147,0.8))',
          }}
          animate={{
            y: [windowHeight + 100, -120],
            x: [0, Math.random() * 60 - 30],
            opacity: [0, heart.opacity, heart.opacity * 0.9, 0],
            scale: [0.8, 1.2, 1, 0.9],
            rotate: [0, 360],
          }}
          transition={{
            repeat: Infinity,
            duration: 8 + Math.random() * 5,
            delay: heart.delay,
            ease: 'easeInOut',
          }}
        >
          <span className="bg-gradient-to-br from-red-400 via-pink-400 to-red-500 bg-clip-text text-transparent">
            ❤️
          </span>
        </motion.div>
      ))}

      {/* Floating Balloons */}
      {balloons.map((balloon) => (
        <motion.div
          key={`balloon-${balloon.id}`}
          className="absolute drop-shadow-xl"
          style={{
            left: `${balloon.left}%`,
            fontSize: balloon.size,
            opacity: balloon.opacity,
            filter: 'drop-shadow(0 0 25px rgba(255,105,180,0.7))',
          }}
          animate={{
            y: [windowHeight + 150, -150],
            x: [0, Math.random() * 80 - 40],
            rotate: [0, 20, -20, 0],
            scale: [0.9, 1.1, 1, 0.95],
            opacity: [0, balloon.opacity, balloon.opacity * 0.95, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 10 + Math.random() * 6,
            delay: balloon.delay,
            ease: 'easeInOut',
          }}
        >
          🎈
        </motion.div>
      ))}
      
      {/* Additional sparkles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute text-yellow-300"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: 15 + Math.random() * 15,
            filter: 'drop-shadow(0 0 10px rgba(255,255,100,0.8))',
          }}
          animate={{
            y: [windowHeight + 50, -100],
            x: [0, Math.random() * 40 - 20],
            opacity: [0, 0.8, 0.6, 0],
            scale: [0, 1.5, 1, 0],
            rotate: [0, 720],
          }}
          transition={{
            repeat: Infinity,
            duration: 6 + Math.random() * 4,
            delay: Math.random() * 3,
            ease: 'easeInOut',
          }}
        >
          ✨
        </motion.div>
      ))}
    </div>
  );
}
