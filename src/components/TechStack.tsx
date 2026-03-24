import { motion } from "framer-motion";

const technologies = [
  { name: "React", color: "#61DAFB" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "C++", color: "#00599C" },
  { name: "Python", color: "#3776ab" },
  { name: "Node.js", color: "#339933" },
  { name: "Express", color: "#ffffff" },
  { name: "MongoDB", color: "#47A248" },
  { name: "HTML", color: "#E34C26" },
  { name: "CSS", color: "#1572B6" },
  { name: "Git", color: "#F05032" },
  { name: "Tailwind CSS", color: "#06B6D4" },
  { name: "Bootstrap", color: "#7952B3" },
];

const TechStack = () => {
  return (
    <section className="py-16 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-2">
            Technologies I Work With
          </p>
        </motion.div>

        {/* Infinite scroll animation */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
          
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-8"
          >
            {[...technologies, ...technologies].map((tech, index) => (
              <div
                key={`${tech.name}-${index}`}
                className="flex items-center gap-3 px-6 py-3 rounded-full bg-secondary/50 border border-border/50 whitespace-nowrap hover:border-primary/50 transition-colors"
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: tech.color }}
                />
                <span className="text-foreground font-medium">{tech.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
