import { motion } from "framer-motion";
import { ArrowDown, Code, Github, Linkedin, Mail } from "lucide-react";
import profileImage from "@/assets/profile.jpg";
import TypingAnimation from "./TypingAnimation";
import GlitchText from "./GlitchText";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-16">
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Profile Picture with animated ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            {/* Animated gradient ring */}
            <motion.div 
              className="absolute -inset-3 bg-gradient-primary rounded-full opacity-75"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute -inset-2 bg-gradient-primary rounded-full opacity-50 blur-sm"
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-0 bg-gradient-primary rounded-full blur-xl opacity-50 animate-pulse-glow" />
            <img
              src={profileImage}
              alt="Jyotika"
              className="relative w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-4 border-background shadow-2xl"
            />
            {/* Status indicator */}
            <motion.span 
              className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 rounded-full border-4 border-background"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4"
        >
          <TypingAnimation />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sora text-5xl md:text-7xl font-bold mb-6"
        >
          Hi, I'm{" "}
          <GlitchText text="Jyotika" className="text-gradient inline-block" />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          B.Tech CSE student at Lovely Professional University, passionate about building 
          innovative web applications and solving real-world problems with{" "}
          <span className="text-primary">React</span>,{" "}
          <span className="text-primary">JavaScript</span>, and{" "}
          <span className="text-primary">Python</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center justify-center gap-4 mb-16"
        >
          {[
            { href: "https://github.com/JYOTIKA04", icon: Github, label: "GitHub" },
            { href: "https://www.linkedin.com/in/jyotika-sinha-/", icon: Linkedin, label: "LinkedIn" },
            { href: "https://leetcode.com/u/JYOTIKA04/", icon: Code, label: "LeetCode", hoverColor: "hover:bg-[#FFA116]" },
            { href: "mailto:jyotikasinha34@gmail.com", icon: Mail, label: "Email" },
          ].map((social, index) => (
            <motion.a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className={`p-3 rounded-full bg-secondary/80 backdrop-blur-sm border border-border/50 hover:border-primary/50 ${social.hoverColor || "hover:bg-primary"} hover:text-primary-foreground transition-all duration-300 group`}
              title={social.label}
            >
              <social.icon className="w-5 h-5" />
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <motion.a
            href="#projects"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
          >
            <span className="text-sm">Scroll to explore</span>
            <ArrowDown className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
