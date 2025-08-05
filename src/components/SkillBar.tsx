import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface SkillBarProps {
  skillName: string;
  percentage: number;
  color?: string;
  delay?: number;
}

const SkillBar = ({
  skillName = "React",
  percentage = 85,
  color = "#8A2BE2", // Default purple color
  delay = 0.3,
}: SkillBarProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Set visible after component mounts to trigger animation
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-lg mb-4 bg-background">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-white">{skillName}</span>
        <span className="text-sm font-medium text-white">{percentage}%</span>
      </div>
      <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: isVisible ? `${percentage}%` : 0 }}
          transition={{ duration: 1, delay: delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

export default SkillBar;
