'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ScrollHearts() {
  const [hearts, setHearts] = useState<number[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      if (Math.random() > 0.7) {
        setHearts((prev) => [...prev, Date.now()]);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {hearts.map((id) => (
        <motion.div
          key={id}
          initial={{ y: 0, opacity: 1, scale: 0.5 }}
          animate={{ y: -200, opacity: 0, scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute bottom-0 left-[calc(50% - 10px)] text-pink-500 text-2xl pointer-events-none select-none"
        >
          ❤️
        </motion.div>
      ))}
    </>
  );
}
