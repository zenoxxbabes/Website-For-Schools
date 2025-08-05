import React, { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { Button } from "../components/ui/button";

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("Websites");

  const categories = [
    "Websites",
    "Discord Servers",
    "Discord Bots",
    "Texture Packs",
    "Thumbnails & Logos",
  ];

  const projects = {
    Websites: [
      {
        title: "ZENOXX's Portfolio",
        description:
          "My personal portfolio website showcasing my work and skills in web development, Discord management, and texture pack creation.",
        image: "/images/image.png",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
        githubUrl: "https://github.com/zenoxxbabes",
        liveUrl: "https://zenoxxreturns.netlify.app/",
      },
      {
        title: "Ghosty Bot Website",
        description:
          "Official website for Ghosty Discord bot with features showcase and documentation.",
        image: "/images/floeyy.png",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        githubUrl: "https://github.com/zenoxxbabes",
        liveUrl: "https://ghostybot.netlify.app/",
      },
      {
        title: "Floeyy Bot Website",
        description:
          "Modern website for Floeyy moderation bot with advanced features and AI integration.",
        image: "/images/floeyy.png",
        technologies: ["React", "Node.js", "Express", "MongoDB"],
        githubUrl: "https://github.com/zenoxxbabes",
        liveUrl: "https://tinyurl.com/floeyyisonweb",
      },
      {
        title: "Solix Music Bot",
        description:
          "24/7 Discord music bot website with high-quality audio streaming capabilities.",
        image: "/images/solix.png",
        technologies: ["Vue.js", "Node.js", "Discord.js", "YouTube API"],
        githubUrl: "https://github.com/zenoxxbabes",
        liveUrl: "https://tinyurl.com/solixonweb",
      },
    ],
    "Discord Servers": [
      {
        title: "Enemy's Universe",
        description:
          "A thriving gaming community server with custom bots, events, and active moderation.",
        image: "/images/ggggggggggggg.jpg",
        technologies: ["Discord", "Custom Bots", "Moderation", "Events"],
        githubUrl: "#",
        liveUrl: "https://discord.gg/jnFQZ3M8Fs",
      },
      {
        title: "Dark Creation",
        description:
          "Creative community focused on digital art, design, and collaborative projects.",
        image: "/images/jjjjjjj.jpg",
        technologies: ["Discord", "Community Management", "Art Showcase"],
        githubUrl: "#",
        liveUrl: "https://discord.gg/KAdyykNn6Y",
      },
      {
        title: "Dons Official",
        description:
          "Official community server with exclusive content and member benefits.",
        image: "/images/lll.jpg",
        technologies: ["Discord", "Exclusive Content", "Member Benefits"],
        githubUrl: "#",
        liveUrl: "https://discord.gg/mABbAzUjbH",
      },
    ],
    "Discord Bots": [
      {
        title: "Floeyy Moderation Bot",
        description:
          "Advanced AI-powered moderation bot with 24/7 intelligent monitoring. Currently offline for maintenance.",
        image: "/images/floeyy.png",
        technologies: ["Discord.js", "Node.js", "AI Integration", "Database"],
        githubUrl: "#",
        liveUrl: "https://tinyurl.com/floeyyisonweb",
      },
      {
        title: "Solix Music Bot",
        description:
          "High-quality 24/7 Discord music bot with crystal clear sound. Currently offline for updates.",
        image: "/images/solix.png",
        technologies: [
          "Discord.js",
          "YouTube API",
          "Spotify API",
          "Audio Processing",
        ],
        githubUrl: "#",
        liveUrl: "https://tinyurl.com/solixonweb",
      },
      {
        title: "Ghosty Multi-Purpose Bot",
        description:
          "Versatile Discord bot with moderation, music, and utility features. Currently offline for improvements.",
        image: "/images/floeyy.png",
        technologies: ["Python", "Discord.py", "SQLite", "API Integration"],
        githubUrl: "#",
        liveUrl: "https://ghostybot.netlify.app/",
      },
    ],
    "Texture Packs": [
      {
        title: "Make it Warm",
        description:
          "A cozy Minecraft texture pack that transforms your world into a warm, inviting environment.",
        image: "/images/new-project-1.png",
        technologies: [
          "Minecraft",
          "Resource Pack",
          "Texture Design",
          "Photoshop",
        ],
        githubUrl: "#",
        liveUrl:
          "https://www.curseforge.com/minecraft/texture-packs/make-it-warm/files/all?page=1&pageSize=20",
      },
      {
        title: "Custom Private Packs",
        description:
          "ZENOXX creates private texture packs for customers. These can't be distributed publicly without customer permissions.",
        image: "/images/new-project.png",
        technologies: ["Custom Design", "Client Work", "Private Distribution"],
        githubUrl: "#",
        liveUrl:
          "https://drive.google.com/file/d/1qYC_ZYtLqk982e-Of54sPrJZhi1dh8_z/view?usp=drive_link",
      },
    ],
    "Thumbnails & Logos": [
      {
        title: "Gaming Thumbnails",
        description:
          "Eye-catching gaming thumbnails for YouTube videos and social media content.",
        image: "/images/maxresdefault.jpg",
        technologies: ["Photoshop", "After Effects", "Graphic Design"],
        githubUrl: "#",
        liveUrl: "#",
      },
      {
        title: "Discord Server Logos",
        description:
          "Custom logos and branding for Discord servers and gaming communities.",
        image: "/images/yaya.jpg",
        technologies: ["Illustrator", "Logo Design", "Branding"],
        githubUrl: "#",
        liveUrl: "#",
      },
      {
        title: "Minecraft Character Art",
        description:
          "Custom Minecraft character renders and artwork for profiles and content.",
        image: "/images/logo-muhahah.jpg",
        technologies: ["Blender", "Minecraft Rendering", "Character Design"],
        githubUrl: "#",
        liveUrl: "#",
      },
    ],
  };

  const oldProjects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution built with React, Node.js, and MongoDB. Features include user authentication, payment processing, inventory management, and real-time order tracking.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Socket.io"],
      githubUrl: "https://github.com/example/ecommerce",
      liveUrl: "https://ecommerce-demo.com",
    },
    {
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features. Built with modern React and Firebase.",
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80",
      technologies: ["React", "Firebase", "Material-UI", "Framer Motion"],
      githubUrl: "https://github.com/example/taskmanager",
      liveUrl: "https://taskmanager-demo.com",
    },
    {
      title: "Weather Dashboard",
      description:
        "A beautiful weather dashboard that provides detailed weather information, forecasts, and interactive maps. Features location-based weather data and responsive design.",
      image:
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&q=80",
      technologies: ["Vue.js", "OpenWeather API", "Chart.js", "Tailwind CSS"],
      githubUrl: "https://github.com/example/weather",
      liveUrl: "https://weather-dashboard-demo.com",
    },
    {
      title: "Social Media Analytics",
      description:
        "A comprehensive analytics dashboard for social media management. Tracks engagement, growth metrics, and provides insights with beautiful data visualizations.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      technologies: ["React", "D3.js", "Express", "PostgreSQL", "Redis"],
      githubUrl: "https://github.com/example/analytics",
      liveUrl: "https://analytics-demo.com",
    },
    {
      title: "Portfolio Website",
      description:
        "A modern, responsive portfolio website built with React and Framer Motion. Features smooth animations, dark theme, and optimized performance.",
      image:
        "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
      technologies: ["React", "Framer Motion", "Tailwind CSS", "Vite"],
      githubUrl: "https://github.com/example/portfolio",
      liveUrl: "https://portfolio-demo.com",
    },
    {
      title: "Learning Management System",
      description:
        "A comprehensive LMS platform with course creation, student progress tracking, interactive quizzes, and video streaming capabilities.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
      technologies: ["Next.js", "Prisma", "PostgreSQL", "AWS S3", "Stripe"],
      githubUrl: "https://github.com/example/lms",
      liveUrl: "https://lms-demo.com",
    },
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
            ZENOXX's <span className="text-purple-500">Projects</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 text-center mb-16 max-w-3xl mx-auto"
          >
            Explore my diverse portfolio including websites, Discord bots,
            texture packs, and custom designs.
          </motion.p>

          {/* Category Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setActiveCategory(category)}
                variant={activeCategory === category ? "default" : "outline"}
                className={`px-6 py-2 transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-purple-600 text-white"
                    : "border-purple-600 text-purple-400 hover:bg-purple-900/20"
                }`}
              >
                {category}
              </Button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects[activeCategory as keyof typeof projects]?.map(
              (project, index) => (
                <motion.div
                  key={`${activeCategory}-${index}`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <ProjectCard
                    title={project.title}
                    description={project.description}
                    image={project.image}
                    technologies={project.technologies}
                    githubUrl={project.githubUrl}
                    liveUrl={project.liveUrl}
                    onClick={() =>
                      console.log(`Viewing details for ${project.title}`)
                    }
                  />
                </motion.div>
              ),
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center mt-16"
          >
            <h3 className="text-2xl font-bold mb-4 text-purple-500">
              Want to see more?
            </h3>
            <p className="text-gray-300 mb-6">
              Want to collaborate or need custom work? Let's create something
              amazing together!
            </p>
            <a
              href="https://github.com/zenoxxbabes"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors duration-300"
            >
              View GitHub Profile
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
