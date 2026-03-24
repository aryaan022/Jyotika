import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const CallToAction = () => {
  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Glass card */}
          <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-3xl blur-xl" />
          <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 rounded-3xl p-10 md:p-14 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <Quote className="w-12 h-12 text-primary/50 mx-auto mb-4 rotate-180" />
              <p className="text-xl md:text-2xl text-foreground font-medium italic leading-relaxed">
                "The only way to do great work is to love what you do. I'm passionate about 
                creating solutions that make a difference."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-4 mt-8"
            >
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/50" />
              <span className="text-gradient font-sora font-semibold">Jyotika</span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/50" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
