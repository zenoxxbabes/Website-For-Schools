import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface EntranceAnimationProps {
  onComplete?: () => void;
  duration?: number;
}

const EntranceAnimation = ({
  onComplete = () => {},
  duration = 4000,
}: EntranceAnimationProps) => {
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationComplete(true);
      onComplete();
    }, duration);

    return () => clearTimeout(timer);
  }, [onComplete, duration]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black z-50">
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        {/* Animated background grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-purple-900/20" />
          {Array.from({ length: 100 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-px h-px bg-purple-500"
              initial={{
                opacity: 0,
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 2, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: Math.random() * 4 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Main content */}
        <motion.div
          className="text-center z-10 max-w-4xl mx-auto px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* Logo/Brand animation */}
          <motion.div
            className="mb-8"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              duration: 1,
              delay: 0.8,
              type: "spring",
              stiffness: 100,
            }}
          >
            <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-4 border-purple-500">
              <img
                src="/images/hola.jpg"
                alt="ZENOXX"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <span className="text-purple-500">ZENOXX</span>
          </motion.h1>

          <motion.div
            className="h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mb-8"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "300px", opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.8 }}
          />

          <motion.p
            className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-8"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            Crafting digital experiences with passion and precision
          </motion.p>

          {/* Loading indicator */}
          <motion.div
            className="flex items-center justify-center space-x-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 2.8 }}
          >
            <div className="flex space-x-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 bg-purple-500 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </div>
            <span className="text-gray-400 text-sm ml-4">Loading...</span>
          </motion.div>
        </motion.div>

        {/* Exit animation */}
        <motion.div
          className="absolute inset-0 bg-black z-20"
          initial={{ opacity: 1 }}
          animate={{ opacity: animationComplete ? 0 : 1 }}
          transition={{ duration: 0.8, delay: duration / 1000 - 0.8 }}
        />
      </div>
    </div>
  );
};

export default EntranceAnimation;
