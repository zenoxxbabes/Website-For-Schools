import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowDown, Code, Palette, Zap } from "lucide-react";
import EntranceAnimation from "../components/EntranceAnimation";
import { Button } from "../components/ui/button";

const Home = () => {
  const [showEntrance, setShowEntrance] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowEntrance(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  if (showEntrance) {
    return <EntranceAnimation onComplete={() => setShowEntrance(false)} />;
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-500 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
            }}
            animate={{
              y: [null, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-purple-500">ZENOXX</span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Web Developer • Discord Server Manager • Discord Bot Developer •
              Texture Pack Maker
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button
                onClick={() => navigate("/projects")}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 text-lg"
              >
                View My Work
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/contact")}
                className="border-purple-600 text-purple-400 hover:bg-purple-900/20 px-8 py-3 text-lg"
              >
                Get In Touch
              </Button>
            </motion.div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            className="grid md:grid-cols-3 gap-8 mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div
              className="p-6 bg-gray-900/50 rounded-lg border border-purple-900/30 hover:border-purple-500/50 transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <Code className="h-12 w-12 text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Clean Code</h3>
              <p className="text-gray-400">
                Writing maintainable, scalable, and efficient code that stands
                the test of time.
              </p>
            </motion.div>

            <motion.div
              className="p-6 bg-gray-900/50 rounded-lg border border-purple-900/30 hover:border-purple-500/50 transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <Palette className="h-12 w-12 text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Beautiful Design</h3>
              <p className="text-gray-400">
                Creating visually stunning interfaces that provide exceptional
                user experiences.
              </p>
            </motion.div>

            <motion.div
              className="p-6 bg-gray-900/50 rounded-lg border border-purple-900/30 hover:border-purple-500/50 transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <Zap className="h-12 w-12 text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Performance</h3>
              <p className="text-gray-400">
                Optimizing applications for speed, accessibility, and seamless
                user interactions.
              </p>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <p className="text-gray-400 mb-4">Scroll to explore</p>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowDown className="h-6 w-6 text-purple-500" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;
