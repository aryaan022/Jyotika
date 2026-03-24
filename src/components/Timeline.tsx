import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const timelineItems = [
  {
    year: "2023 - Present",
    title: "B.Tech CSE",
    subtitle: "Lovely Professional University",
    description: "Currently pursuing Bachelor of Technology in Computer Science with CGPA 7.8",
    icon: GraduationCap,
    color: "from-blue-500 to-cyan-500",
  },
  {
    year: "2024 - 2025",
    title: "Web Development Training",
    subtitle: "C++ & DSA Fundamentals",
    description: "Completed intensive training on C++ fundamentals and data structures, built student record management system",
    icon: Briefcase,
    color: "from-purple-500 to-pink-500",
  },
  {
    year: "2025",
    title: "Hackathon Achievement",
    subtitle: "Top 20 Ranking",
    description: "Secured Top 20 position in Zinnovatio 3.0 Hackathon among 600+ participating students",
    icon: Award,
    color: "from-amber-500 to-orange-500",
  },
];

const Timeline = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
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
            My Journey
          </motion.span>
          <h2 className="font-sora text-4xl md:text-5xl font-bold">
            Education & <span className="text-gradient">Experience</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary" />

          {timelineItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative flex items-center gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <motion.div
                className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10"
                whileHover={{ scale: 1.2 }}
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>
              </motion.div>

              {/* Content card */}
              <div className={`ml-24 md:ml-0 md:w-[calc(50%-3rem)] ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-card p-6 rounded-xl border border-border/50 hover:border-primary/50 transition-all"
                >
                  <span className={`text-sm font-medium bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                    {item.year}
                  </span>
                  <h3 className="font-sora text-xl font-semibold mt-2">{item.title}</h3>
                  <p className="text-primary text-sm mt-1">{item.subtitle}</p>
                  <p className="text-muted-foreground text-sm mt-3">{item.description}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
