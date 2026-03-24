import { motion } from "framer-motion";

interface SkillBarProps {
  name: string;
  level: number;
  color: string;
}

const SkillBar = ({ name, level, color }: SkillBarProps) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-foreground font-medium">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  );
};

const skills = [
  { name: "C++ / JavaScript", level: 85, color: "from-cyan-500 to-blue-500" },
  { name: "React / Frontend", level: 80, color: "from-green-500 to-emerald-500" },
  { name: "Node.js / Backend", level: 80, color: "from-purple-500 to-pink-500" },
  { name: "Python / Problem Solving", level: 82, color: "from-amber-500 to-orange-500" },
];

const SkillBars = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-card p-6 rounded-xl border border-border/50"
    >
      <h3 className="font-sora font-semibold text-lg mb-6">Technical Proficiency</h3>
      <div className="space-y-5">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <SkillBar {...skill} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SkillBars;
