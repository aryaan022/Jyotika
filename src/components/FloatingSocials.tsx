import { motion } from "framer-motion";
import { Code, Github, Linkedin, Mail } from "lucide-react";

const FloatingSocials = () => {
  const socials = [
    { icon: Github, href: "https://github.com/JYOTIKA04", label: "GitHub", color: "hover:text-foreground" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/jyotika-sinha-/", label: "LinkedIn", color: "hover:text-blue-500" },
    { icon: Code, href: "https://leetcode.com/u/JYOTIKA04/", label: "LeetCode", color: "hover:text-[#FFA116]" },
    { icon: Mail, href: "mailto:jyotikasinha34@gmail.com", label: "Email", color: "hover:text-primary" },
  ];

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.5 }}
      className="fixed left-6 bottom-0 z-40 hidden lg:flex flex-col items-center gap-6"
    >
      {socials.map((social, index) => (
        <motion.a
          key={social.label}
          href={social.href}
          target={social.href.startsWith("mailto") ? undefined : "_blank"}
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7 + index * 0.1 }}
          whileHover={{ y: -3, scale: 1.2 }}
          className={`text-muted-foreground ${social.color} transition-colors`}
          title={social.label}
        >
          <social.icon className="w-5 h-5" />
        </motion.a>
      ))}
      <div className="w-px h-24 bg-border" />
    </motion.div>
  );
};

export default FloatingSocials;
