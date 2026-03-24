import { motion } from "framer-motion";
import { Award, Code2, Database, GraduationCap, Layout, Server } from "lucide-react";
import LeetCodeStats from "./LeetCodeStats";
import GitHubActivity from "./GitHubActivity";
import SkillBars from "./SkillBars";

const skills = [
  {
    icon: Code2,
    title: "Languages",
    items: ["C++", "JavaScript", "Python", "PHP"],
  },
  {
    icon: Layout,
    title: "Frontend",
    items: ["React", "HTML", "CSS", "Bootstrap", "Tailwind CSS"],
  },
  {
    icon: Server,
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "NLP APIs"],
  },
  {
    icon: Database,
    title: "Tools & Soft Skills",
    items: ["Git/GitHub", "MongoDB", "Figma", "Postman"],
  },
];

const achievements = [
  "Solved 1000+ coding problems on LeetCode & CodeChef",
  "Secured Top 20 in Zinnovatio 3.0 Hackathon (600+ students)",
  "Built 2+ full-stack web applications with modern tech stack",
];

const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative">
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
            About Me
          </motion.span>
          <h2 className="font-sora text-4xl md:text-5xl font-bold mb-6">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            B.Tech CSE student at Lovely Professional University with a passion for 
            full-stack development, problem-solving, and creating impactful web solutions.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-card p-6 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 group"
            >
              <motion.div 
                className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
                whileHover={{ rotate: [0, -10, 10, 0] }}
              >
                <skill.icon className="w-6 h-6 text-primary" />
              </motion.div>
              <h3 className="font-sora font-semibold text-lg mb-3">{skill.title}</h3>
              <ul className="space-y-2">
                {skill.items.map((item) => (
                  <li key={item} className="text-muted-foreground text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Skill Bars + Stats Row */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          <SkillBars />
          <LeetCodeStats />
          <GitHubActivity />
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-card p-8 rounded-xl border border-border/50"
        >
          <div className="flex items-center gap-3 mb-6">
            <motion.div 
              className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Award className="w-6 h-6 text-white" />
            </motion.div>
            <h3 className="font-sora font-semibold text-xl">Achievements</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="p-4 rounded-lg bg-secondary/50 border border-border/50 hover:border-primary/30 transition-all"
              >
                <p className="text-sm text-foreground">{achievement}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
