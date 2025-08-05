import React from "react";
import { motion } from "framer-motion";
import SkillBar from "../components/SkillBar";
import {
  Code,
  Database,
  Palette,
  Server,
  Smartphone,
  Globe,
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="h-8 w-8" />,
      skills: [
        { name: "Python", percentage: 95, color: "#3776AB" },
        { name: "JavaScript", percentage: 85, color: "#F7DF1E" },
        { name: "TypeScript", percentage: 80, color: "#3178C6" },
        { name: "HTML/CSS", percentage: 90, color: "#E34F26" },
        { name: "Java", percentage: 70, color: "#ED8B00" },
      ],
    },
    {
      title: "Web Development",
      icon: <Globe className="h-8 w-8" />,
      skills: [
        { name: "React/Next.js", percentage: 85, color: "#61DAFB" },
        { name: "Node.js", percentage: 80, color: "#339933" },
        { name: "Express.js", percentage: 75, color: "#000000" },
        { name: "Tailwind CSS", percentage: 88, color: "#06B6D4" },
        { name: "REST APIs", percentage: 82, color: "#FF6B35" },
      ],
    },
    {
      title: "Discord Development",
      icon: <Server className="h-8 w-8" />,
      skills: [
        { name: "Discord.js", percentage: 92, color: "#5865F2" },
        { name: "Discord.py", percentage: 95, color: "#3776AB" },
        { name: "Bot Development", percentage: 90, color: "#8A2BE2" },
        { name: "Server Management", percentage: 95, color: "#7289DA" },
        { name: "Community Building", percentage: 88, color: "#99AAB5" },
      ],
    },
    {
      title: "Design & Creative",
      icon: <Palette className="h-8 w-8" />,
      skills: [
        { name: "Texture Pack Design", percentage: 90, color: "#8B4513" },
        { name: "Photoshop", percentage: 85, color: "#31A8FF" },
        { name: "Blender", percentage: 75, color: "#F5792A" },
        { name: "Logo Design", percentage: 80, color: "#FF61F6" },
        { name: "Thumbnail Creation", percentage: 88, color: "#FF0000" },
      ],
    },
  ];

  const tools = [
    { name: "Python", icon: "🐍" },
    { name: "Discord", icon: "💬" },
    { name: "React", icon: "⚛️" },
    { name: "Minecraft", icon: "⛏️" },
    { name: "Photoshop", icon: "🎨" },
    { name: "Git", icon: "📝" },
    { name: "VS Code", icon: "💻" },
    { name: "Blender", icon: "🎭" },
  ];

  return (
    <div className="min-h-screen bg-black text-white py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-8 text-center">
            ZENOXX's <span className="text-purple-500">Skills</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 text-center mb-16 max-w-3xl mx-auto"
          >
            I'm passionate about creating digital experiences through web
            development, Discord bot creation, and custom texture pack design.
            Here's my technical expertise.
          </motion.p>

          {/* Skills Categories */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * categoryIndex }}
                className="bg-gray-900/30 p-8 rounded-lg border border-purple-900/30"
              >
                <div className="flex items-center mb-6">
                  <div className="text-purple-500 mr-4">{category.icon}</div>
                  <h3 className="text-2xl font-bold">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skillIndex}
                      skillName={skill.name}
                      percentage={skill.percentage}
                      color={skill.color}
                      delay={0.2 + skillIndex * 0.1}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tools & Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mb-16"
          >
            <h3 className="text-3xl font-bold mb-8 text-purple-500">
              Tools & Technologies
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-2 bg-gray-900/50 px-4 py-2 rounded-full border border-purple-900/30 hover:border-purple-500/50 transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -2 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.8 + index * 0.05 }}
                >
                  <span className="text-2xl">{tool.icon}</span>
                  <span className="text-white font-medium">{tool.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Learning Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-center bg-gray-900/30 p-8 rounded-lg border border-purple-900/30"
          >
            <h3 className="text-2xl font-bold mb-4 text-purple-500">
              My Approach
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
              I believe in creating engaging digital experiences through clean
              code, innovative bot solutions, and beautiful texture designs. My
              focus is on building strong online communities and delivering
              high-quality custom work for clients.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
