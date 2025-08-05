import React from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

interface ProjectCardProps {
  title?: string;
  description?: string;
  image?: string;
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
  onClick?: () => void;
}

const ProjectCard = ({
  title = "Project Title",
  description = "This is a description of the project. It showcases the skills and technologies used in building this application.",
  image = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
  technologies = ["React", "TypeScript", "Tailwind CSS"],
  githubUrl = "#",
  liveUrl = "#",
  onClick = () => {},
}: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="w-full"
    >
      <Card className="overflow-hidden h-full flex flex-col bg-black border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
        <div className="relative overflow-hidden h-48">
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <div className="flex gap-2">
              {githubUrl && (
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  className="bg-black/50 border-white/20 hover:bg-purple-900/50"
                >
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-1" /> Code
                  </a>
                </Button>
              )}
              {liveUrl && (
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  className="bg-black/50 border-white/20 hover:bg-purple-900/50"
                >
                  <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-1" /> Demo
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>

        <CardHeader className="pb-2">
          <CardTitle className="text-white text-xl">{title}</CardTitle>
        </CardHeader>

        <CardContent className="flex-grow">
          <CardDescription className="text-gray-400 mb-4 line-clamp-3">
            {description}
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {technologies.map((tech, index) => (
              <Badge
                key={index}
                variant="outline"
                className="bg-purple-900/20 text-purple-300 border-purple-500/30"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="pt-0">
          <Button
            variant="ghost"
            onClick={onClick}
            className="text-purple-400 hover:text-purple-300 hover:bg-purple-900/20 p-0 flex items-center"
          >
            View Details <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ProjectCard;
