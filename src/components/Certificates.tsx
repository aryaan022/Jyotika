import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certificates = [
  {
    title: "Automation Tester & Master GoogleAI API",
    issuer: "Udemy",
    date: "Sep 2025",
    link: "https://www.udemy.com",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "C++ Programming: OOPs and DSA",
    issuer: "CSE Pathshala",
    date: "Jul 2025",
    link: "https://www.csepathshala.com",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL IIT Kharagpur",
    date: "Nov 2024",
    link: "https://nptel.ac.in",
    color: "from-green-500 to-emerald-500",
  },
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-24 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            Credentials
          </p>
          <h2 className="font-sora text-4xl md:text-5xl font-bold">
            My <span className="text-gradient">Certificates</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative block"
            >
              {/* Gradient glow effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${cert.color} rounded-xl opacity-0 group-hover:opacity-75 blur transition-all duration-500`} />
              
              <div className="relative bg-card p-6 rounded-xl border border-border/50 h-full">
                {/* Top gradient bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.color} rounded-t-xl`} />
                
                <div className="flex items-start justify-between mb-4 pt-2">
                  <motion.div 
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center shadow-lg`}
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <Award className="w-7 h-7 text-white" />
                  </motion.div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                
                <h3 className="font-sora font-semibold text-foreground mb-3 group-hover:text-primary transition-colors leading-tight">
                  {cert.title}
                </h3>
                
                <div className="flex items-center justify-between text-sm">
                  <span className={`font-medium bg-gradient-to-r ${cert.color} bg-clip-text text-transparent`}>
                    {cert.issuer}
                  </span>
                  <span className="text-muted-foreground">{cert.date}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
