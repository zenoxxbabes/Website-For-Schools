import React from "react";
import { motion } from "framer-motion";
import { User, Heart, Coffee, Award } from "lucide-react";

const About = () => {
  const stats = [
    {
      icon: <User className="h-8 w-8" />,
      label: "Years Experience",
      value: "2+",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      label: "Projects Completed",
      value: "30+",
    },
    {
      icon: <Coffee className="h-8 w-8" />,
      label: "Cups of Coffee",
      value: "56+",
    },
    {
      icon: <Award className="h-8 w-8" />,
      label: "Discord Servers",
      value: "15+",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-8 text-center">
            About <span className="text-purple-500">ZENOXX</span>
          </h1>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img
                src="/images/hola.jpg"
                alt="ZENOXX Profile"
                className="w-full max-w-md mx-auto rounded-lg shadow-2xl border border-purple-500/20"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-purple-500">
                Hello, I'm ZENOXX
              </h2>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                I'm a passionate web developer with 2+ years of experience
                creating digital solutions. I specialize in Discord server
                management, Discord bot development, and creating custom texture
                packs for Minecraft.
              </p>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                When I'm not coding, you can find me managing Discord
                communities, creating custom bots, or designing beautiful
                texture packs. I have a strong background in Python and
                JavaScript development.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                I believe in creating engaging digital experiences and building
                strong online communities through innovative solutions.
              </p>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-gray-900/50 rounded-lg border border-purple-900/30 hover:border-purple-500/50 transition-all duration-300"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              >
                <div className="text-purple-500 mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Philosophy Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-center bg-gray-900/30 p-8 rounded-lg border border-purple-900/30"
          >
            <h3 className="text-2xl font-bold mb-4 text-purple-500">
              My Philosophy
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
              "Great software is not just about the code—it's about
              understanding people, solving real problems, and creating
              experiences that make life better. Every line of code should serve
              a purpose, and every design decision should enhance the user's
              journey."
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
