import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import TiltCard from "./TiltCard";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  index: number;
  gradient?: string;
}

const ProjectCard = ({
  title,
  description,
  technologies,
  githubUrl,
  liveUrl,
  index,
  gradient = "from-primary to-accent",
}: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
    >
      <TiltCard className="group relative h-full">
        {/* Animated gradient border */}
        <motion.div 
          className={`absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-xl opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500`}
        />
        
        <div className="relative bg-card rounded-xl p-6 border border-border/50 h-full flex flex-col" style={{ transform: "translateZ(50px)" }}>
          {/* Header gradient */}
          <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient} rounded-t-xl opacity-50 group-hover:opacity-100 transition-opacity`} />
          
          {/* Project number */}
          <span className="absolute top-4 right-4 text-6xl font-bold text-foreground/5 group-hover:text-primary/10 transition-colors">
            0{index + 1}
          </span>
          
          <div className="relative z-10 flex-1 flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <motion.div 
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold text-xl shadow-lg`}
                  whileHover={{ rotate: [0, -5, 5, 0], scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  style={{ transform: "translateZ(30px)" }}
                >
                  {title.charAt(0)}
                </motion.div>
                <h3 className="font-sora text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                  {title}
                </h3>
              </div>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
              {description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {technologies.slice(0, 5).map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-secondary/80 text-secondary-foreground border border-border/50 hover:border-primary/50 hover:text-primary transition-all cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
              {technologies.length > 5 && (
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-secondary/50 text-muted-foreground">
                  +{technologies.length - 5} more
                </span>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <motion.a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-secondary/80 text-foreground hover:bg-secondary transition-colors text-sm font-medium"
              >
                <Github className="w-4 h-4" />
                <span>Code</span>
              </motion.a>
              <motion.a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r ${gradient} text-white text-sm font-medium hover:opacity-90 transition-opacity`}
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </motion.a>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

export default ProjectCard;
