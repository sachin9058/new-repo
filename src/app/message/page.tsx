'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import FloatingEffects from '../components/FloatingEffect';
import ScrollHearts from '../components/ScrolllHearts';
import Confetti from 'react-confetti';
import { useRouter } from 'next/navigation';

export default function Message() {
    const [isClient, setIsClient] = useState(false);
    const router = useRouter();

    useEffect(() => {
    if (typeof window !== 'undefined') {
      const loggedIn = localStorage.getItem('loggedIn');
      if (!loggedIn) router.push('/');
    }
  }, [router]);


    useEffect(() => {
        setIsClient(true);
        const audio = document.getElementById('bg-music') as HTMLAudioElement;
        audio?.play().catch(() => { });
    }, []);

    const extraMessages = [
        "Badal chand ko chhupa skta hai,, 💕💞",
        "Aasman ko nhi... ✨❤️",
        "Ishq wo vi kaarte hai 🫣",
        "Hum Sabko Bhula Skte hai Aapko mhi... ❤️💖",

        "Pata hai ye Aapki hi Shayari hai Aap Sunaye the ek baar 😄😄"
    ];

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-pink-300 via-red-300 to-rose-300 px-4 sm:px-6 md:px-8">
            {/* Animated background gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-pink-500/30 via-transparent to-white/30 animate-pulse pointer-events-none"></div>
            
            {isClient && (
                <>
                    <Confetti
                        width={window.innerWidth}
                        height={window.innerHeight}
                        numberOfPieces={400}
                        recycle={true}
                        gravity={0.25}
                        friction={0.98}
                        wind={0.03}
                        colors={['#ff1493', '#ff69b4', '#ffb6c1', '#ff6b9d', '#ffc0cb']}
                    />

                    <FloatingEffects />
                    <ScrollHearts />
                </>
            )}

            <motion.div
                initial={{ scale: 0.9, opacity: 0, rotateX: 20 }}
                animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                transition={{ duration: 1.3, type: "spring", stiffness: 80 }}
                className="relative z-10 bg-white/40 backdrop-blur-xl rounded-3xl shadow-2xl border-4 border-pink-400 p-10 max-w-4xl w-full text-center overflow-hidden"
            >
                {/* Shimmer effect */}
                <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none"
                />
                
                <motion.h1
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1.5, type: 'spring', stiffness: 120 }}
                    className="text-6xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold bg-gradient-to-r from-red-600 via-pink-500 to-red-600 bg-clip-text text-transparent mb-8 drop-shadow-2xl relative z-10"
                >
                    To My Dearest Anu Buddy💕
                </motion.h1>

                {/* Love Message */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 2 }}
                    className="bg-gradient-to-r from-pink-300/50 to-red-300/50 backdrop-blur-sm rounded-2xl p-8 mb-10 border-2 border-pink-400 shadow-xl relative z-10"
                >
                    <p className="text-2xl sm:text-xl md:text-2xl lg:text-3xl text-pink-800 font-bold leading-relaxed">
                        Dearest Anu, you make every day brighter and my heart fuller. I hope your
                        birthday is as amazing and beautiful as you are 💖💖
                    </p>
                </motion.div>

                {isClient && (
                    <div className="mt-20 space-y-12 relative z-10">
                        {extraMessages.map((msg, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 80, scale: 0.8 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 1, delay: idx * 0.2, type: "spring" }}
                                className="bg-white/60 backdrop-blur-md rounded-3xl p-8 shadow-2xl border-2 border-pink-300"
                            >
                                <p className="text-2xl sm:text-xl md:text-2xl lg:text-3xl text-pink-800 text-center font-semibold leading-relaxed">
                                    {msg}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                )}
                
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 1.5, delay: 1.5, type: "spring", stiffness: 150 }}
                    className="mt-16 relative z-10"
                >
                    <motion.div
                        animate={{ 
                            scale: [1, 1.2, 1],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-red-600 via-pink-500 to-red-600 bg-clip-text text-transparent drop-shadow-2xl"
                    >
                        ❤️ Happy Birthday Anu Buddy 🥳🎂
                    </motion.div>
                </motion.div>
            </motion.div>
        </div>
    );
}
