import { motion } from "framer-motion";
import { Code, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            Get In Touch
          </p>
          <h2 className="font-sora text-4xl md:text-5xl font-bold mb-6">
            Let's Work <span className="text-gradient">Together</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            I'm currently open to internship opportunities and exciting projects. 
            Feel free to reach out if you'd like to collaborate!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {[
              { icon: Mail, label: "Email", value: "jyotikasinha34@gmail.com", href: "mailto:jyotikasinha34@gmail.com" },
              { icon: Phone, label: "Phone", value: "+91-8901136011", href: "tel:+918901136011" },
              { icon: MapPin, label: "Location", value: "Haryana, India", href: "#" },
            ].map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="text-foreground font-medium group-hover:text-primary transition-colors">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-primary opacity-20 rounded-2xl blur-xl" />
            <div className="relative bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 text-center">
              <h3 className="font-sora text-2xl font-bold mb-4">Ready to collaborate?</h3>
              <p className="text-muted-foreground mb-6">
                Drop me an email or connect on social media. I'd love to hear from you!
              </p>
              
              <motion.a
                href="mailto:jyotikasinha34@gmail.com"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-primary text-primary-foreground font-semibold rounded-full hover:opacity-90 transition-opacity group w-full justify-center"
              >
                <Mail className="w-5 h-5" />
                <span>Send an Email</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <div className="flex items-center justify-center gap-4 mt-6">
                {[
                  { icon: Github, href: "https://github.com/JYOTIKA04", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/jyotika-sinha-/", label: "LinkedIn" },
                  { icon: Code, href: "https://leetcode.com/u/JYOTIKA04/", label: "LeetCode", hoverBg: "hover:bg-[#FFA116]" },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-3 rounded-full bg-secondary/80 border border-border/50 hover:border-primary/50 ${social.hoverBg || "hover:bg-primary"} hover:text-primary-foreground transition-all duration-300`}
                    title={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
