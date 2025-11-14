'use client';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import FloatingEffects from '../components/FloatingEffect';
import { useEffect } from 'react';

const chatMemories = [
  { 
    date: '14 June 2025', 
    message: 'The day we first met... and my world changed forever 💕',
    sender: 'You'
  },
  { 
    date: '15 June 2025', 
    message: 'I couldn\'t stop thinking about you all day 🥰',
    sender: 'Me'
  },
  { 
    date: '20 June 2025', 
    message: 'Every conversation with you makes my day brighter ✨',
    sender: 'You'
  },
  { 
    date: '1 July 2025', 
    message: 'You make me laugh like no one else can �',
    sender: 'Me'
  },
  { 
    date: '10 July 2025', 
    message: 'I love our late night conversations 🌙',
    sender: 'You'
  },
  { 
    date: '17 July 2025', 
    message: 'Our first meet up at Kaal Bhairav - best day ever! 🌸',
    sender: 'Me'
  },
  { 
    date: '25 July 2025', 
    message: 'Your smile is my favorite thing in the world 😊',
    sender: 'You'
  },
  { 
    date: '5 August 2025', 
    message: 'Thank you for being my best friend 🤗',
    sender: 'Me'
  },
  { 
    date: '15 August 2025', 
    message: 'Every moment with you is a treasure 💎',
    sender: 'You'
  },
  { 
    date: '1 September 2025', 
    message: 'You understand me like no one else does 💞',
    sender: 'Me'
  },
  { 
    date: '10 September 2025', 
    message: 'Our silly jokes and endless laughter 🤭',
    sender: 'You'
  },
  { 
    date: 'Till Now', 
    message: 'Best Friend Forever Baby and so much more! 🥰❤️',
    sender: 'Us'
  },
]; 

export default function Memories() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const loggedIn = localStorage.getItem('loggedIn');
      if (!loggedIn) router.push('/');
    }
  }, [router]);


 

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-200 via-rose-200 to-pink-300 overflow-hidden">
      <FloatingEffects />
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-pink-400/20 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center px-6 py-12 sm:px-8 lg:px-16">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, type: "spring", stiffness: 100 }}
          className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-red-600 via-pink-500 to-red-600 bg-clip-text text-transparent mb-10 text-center drop-shadow-2xl"
        >
          Our Beautiful Journey 💖
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full max-w-7xl mb-16"
        >
          <motion.h2
            animate={{ 
              textShadow: [
                "0 0 10px rgba(255,20,147,0.3)",
                "0 0 20px rgba(255,105,180,0.5)",
                "0 0 10px rgba(255,20,147,0.3)",
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-4xl font-bold text-red-500 mb-10 text-center"
          >
            Our Chat Memories 💬💕
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {['/s1.png', '/s2.png', '/s3.png', '/s4.png', '/s5.png', '/s6.png', '/s7.png', '/s8.png', '/s9.png', '/s10.png', '/s11.png', '/s12.png'].map((screenshot, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                whileHover={{ scale: 1.08, y: -15, rotateZ: 2 }}
                className="relative group"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-pink-400 bg-white hover:shadow-pink-400/50 transition-all duration-300">
                  {/* Animated corner badge */}
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-3 -right-3 z-10 w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl"
                  >
                    <span className="text-white text-xl">💌</span>
                  </motion.div>
                  
                  <div className="relative w-full aspect-[9/16] overflow-hidden">
                    <img
                      src={screenshot}
                      alt={`Chat memory ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                    />
                    {/* Hover overlay with gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-pink-600/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  {/* Slide-up label */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-pink-600 via-pink-500 to-transparent p-5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                    <p className="text-white text-center font-bold text-lg drop-shadow-lg">
                      Memory {idx + 1} ❤️
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full max-w-5xl mb-12 mt-20"
        >
          <div className="relative bg-gradient-to-r from-pink-500 via-red-500 to-rose-500 rounded-3xl p-10 shadow-2xl overflow-hidden">
            {/* Animated shimmer effect */}
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
            
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring" }}
              className="absolute -top-8 left-1/2 transform -translate-x-1/2"
            >
              <div className="bg-white rounded-full px-8 py-3 shadow-2xl border-4 border-pink-300">
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-4xl"
                >
                  💖
                </motion.span>
              </div>
            </motion.div>
            
            <h3 className="text-4xl md:text-5xl font-bold text-white text-center mb-6 mt-6 drop-shadow-xl">
              Our Love Line
            </h3>
            
            <div className="bg-white/25 backdrop-blur-md rounded-3xl p-8 border-2 border-white/50 shadow-inner">
              <p className="text-white text-xl md:text-2xl text-center leading-relaxed font-semibold italic drop-shadow-lg">
                "I Know buddy ab hamari etni baate ni hoti hai but still aapke liyee ek
                ek special jagah hai. Pta hai hum roj miss karte bahut miss karte but ab kya kiya ja skta hai.
                Ek baar aap vi bole the ek aapke andar vi feelings but sab jaisa socha tha wese nhi hua aur hamari 
                baate band ho gyi but still I really really Love u my Dearest Anu Buddy...
                Aur hmm Apni life me hamesha khus rehna and aacha karna and apna dhyan rakhna Buddy💖
                and Wishing u A veryy Happies Birthdayy Again Buddyy 🥳🥳🥳 💕✨"
              </p>
            </div>

            <div className="flex justify-center mt-8 space-x-4">
              <motion.span
                animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                className="text-4xl"
              >💝</motion.span>
              <motion.span
                animate={{ scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                className="text-4xl"
              >💗</motion.span>
              <motion.span
                animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
                className="text-4xl"
              >💖</motion.span>
              <motion.span
                animate={{ scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                className="text-4xl"
              >💕</motion.span>
            </div>
          </div>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.15, boxShadow: "0 15px 50px rgba(255, 20, 147, 0.5)" }}
          whileTap={{ scale: 0.95 }}
          className="mt-16 bg-gradient-to-r from-pink-500 via-red-500 to-pink-500 text-white px-12 py-5 rounded-full hover:shadow-2xl transition-all text-2xl font-bold relative overflow-hidden group"
          onClick={() => router.push('/message')}
        >
          <span className="relative z-10">Read My Message 💌</span>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />
        </motion.button>
      </div>
    </div>
  );
}
