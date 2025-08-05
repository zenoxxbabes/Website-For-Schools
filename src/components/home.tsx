import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Github, Linkedin, Mail, ExternalLink, Menu, X } from "lucide-react";
import EntranceAnimation from "./EntranceAnimation";
import { Button } from "./ui/button";

const Home = () => {
  const [showEntrance, setShowEntrance] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Hide entrance animation after 3 seconds
    const timer = setTimeout(() => {
      setShowEntrance(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleNavigation = (path: string) => {
    // For now, just log the navigation since we don't have actual pages yet
    console.log(`Navigating to ${path}`);
    // navigate(`/${path}`);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  if (showEntrance) {
    return <EntranceAnimation onComplete={() => setShowEntrance(false)} />;
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Mobile Menu Button */}
      <div className="fixed top-4 right-4 z-50 md:hidden">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleMenu}
          className="text-white hover:bg-purple-900/20"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className={`fixed inset-0 z-40 bg-black/95 flex flex-col items-center justify-center md:hidden ${menuOpen ? "block" : "hidden"}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <nav className="flex flex-col items-center gap-8 text-xl">
          <motion.button
            whileHover={{ scale: 1.05, color: "#a855f7" }}
            onClick={() => {
              handleNavigation("");
              setMenuOpen(false);
            }}
            className="hover:text-purple-500 transition-colors"
          >
            Home
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, color: "#a855f7" }}
            onClick={() => {
              handleNavigation("about");
              setMenuOpen(false);
            }}
            className="hover:text-purple-500 transition-colors"
          >
            About
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, color: "#a855f7" }}
            onClick={() => {
              handleNavigation("projects");
              setMenuOpen(false);
            }}
            className="hover:text-purple-500 transition-colors"
          >
            Projects
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, color: "#a855f7" }}
            onClick={() => {
              handleNavigation("skills");
              setMenuOpen(false);
            }}
            className="hover:text-purple-500 transition-colors"
          >
            Skills
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, color: "#a855f7" }}
            onClick={() => {
              handleNavigation("contact");
              setMenuOpen(false);
            }}
            className="hover:text-purple-500 transition-colors"
          >
            Contact
          </motion.button>
        </nav>
      </motion.div>

      {/* Desktop Layout */}
      <div className="flex min-h-screen">
        {/* Side Navigation */}
        <motion.div
          className="hidden md:flex w-64 bg-black border-r border-purple-900/30 flex-col justify-between fixed h-screen"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="p-6">
            <motion.div
              className="text-2xl font-bold mb-12 text-purple-500"
              whileHover={{ scale: 1.05 }}
            >
              Portfolio
            </motion.div>
            <nav className="flex flex-col gap-6">
              <motion.button
                whileHover={{ x: 10, color: "#a855f7" }}
                onClick={() => handleNavigation("")}
                className="hover:text-purple-500 transition-all flex items-center gap-2"
              >
                Home
              </motion.button>
              <motion.button
                whileHover={{ x: 10, color: "#a855f7" }}
                onClick={() => handleNavigation("about")}
                className="hover:text-purple-500 transition-all flex items-center gap-2"
              >
                About
              </motion.button>
              <motion.button
                whileHover={{ x: 10, color: "#a855f7" }}
                onClick={() => handleNavigation("projects")}
                className="hover:text-purple-500 transition-all flex items-center gap-2"
              >
                Projects
              </motion.button>
              <motion.button
                whileHover={{ x: 10, color: "#a855f7" }}
                onClick={() => handleNavigation("skills")}
                className="hover:text-purple-500 transition-all flex items-center gap-2"
              >
                Skills
              </motion.button>
              <motion.button
                whileHover={{ x: 10, color: "#a855f7" }}
                onClick={() => handleNavigation("contact")}
                className="hover:text-purple-500 transition-all flex items-center gap-2"
              >
                Contact
              </motion.button>
            </nav>
          </div>
          <div className="p-6 border-t border-purple-900/30">
            <div className="flex gap-4 justify-center">
              <motion.a
                href="https://github.com/zenoxxreturns"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: "#a855f7" }}
                className="text-gray-400 hover:text-purple-500 transition-all"
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: "#a855f7" }}
                className="text-gray-400 hover:text-purple-500 transition-all"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                href="mailto:contact@example.com"
                whileHover={{ y: -5, color: "#a855f7" }}
                className="text-gray-400 hover:text-purple-500 transition-all"
              >
                <Mail size={20} />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.main
          className="flex-1 md:ml-64 p-6 md:p-12 bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="h-screen flex flex-col justify-center"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                <span className="text-white">Hi, I'm </span>
                <span className="text-purple-500">Zeno</span>
              </h1>
              <motion.p
                className="text-xl md:text-2xl text-gray-300 mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.8 }}
              >
                I create digital experiences that inspire.
              </motion.p>
              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 1 }}
              >
                <Button
                  onClick={() => handleNavigation("projects")}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-2 rounded-md"
                >
                  View Projects
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleNavigation("contact")}
                  className="border-purple-600 text-purple-500 hover:bg-purple-900/20 px-8 py-2 rounded-md"
                >
                  Contact Me
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </motion.main>
      </div>

      {/* Mobile Footer */}
      <motion.div
        className="md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-purple-900/30 p-4 flex justify-center"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <div className="flex gap-8">
          <motion.a
            href="https://github.com/zenoxxreturns"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5, color: "#a855f7" }}
            className="text-gray-400 hover:text-purple-500 transition-all"
          >
            <Github size={20} />
          </motion.a>
          <motion.a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5, color: "#a855f7" }}
            className="text-gray-400 hover:text-purple-500 transition-all"
          >
            <Linkedin size={20} />
          </motion.a>
          <motion.a
            href="mailto:contact@example.com"
            whileHover={{ y: -5, color: "#a855f7" }}
            className="text-gray-400 hover:text-purple-500 transition-all"
          >
            <Mail size={20} />
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
