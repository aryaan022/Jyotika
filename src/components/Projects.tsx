import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Fresh Basket - E-Commerce Platform",
    description:
      "An innovative web-based grocery e-commerce application providing a seamless online shopping experience. Users can browse, search, and purchase a wide range of grocery items including fruits, vegetables, and dairy products. Features advanced filtering, sorting options, and exceptional performance metrics.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "Bootstrap", "Tailwind CSS"],
    githubUrl: "https://github.com/JYOTIKA04/fresh-basket",
    liveUrl: "https://fresh-basket-demo.vercel.app",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "Sleep Apex - AI Chatbot",
    description:
      "An AI-powered conversational chatbot providing information and guidance on sleep patterns, sleep systems, and preventive measures. Delivers detailed information to help users understand sleep patterns and risk factors that may disrupt sleep quality.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Python", "Node.js", "MongoDB", "NLP APIs"],
    githubUrl: "https://github.com/JYOTIKA04/chatbot",
    liveUrl: "https://sleep-apex-demo.vercel.app",
    gradient: "from-purple-500 to-violet-500",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
          >
            Portfolio
          </motion.span>
          <h2 className="font-sora text-4xl md:text-5xl font-bold">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A collection of projects that showcase my skills in full-stack development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
