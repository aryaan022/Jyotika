import { motion } from "framer-motion";

const FloatingEmail = () => {
  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.5 }}
      className="fixed right-6 bottom-0 z-40 hidden lg:flex flex-col items-center gap-6"
    >
      <motion.a
        href="mailto:jyotikasinha34@gmail.com"
        whileHover={{ y: -3 }}
        className="text-muted-foreground hover:text-primary transition-colors text-xs tracking-widest"
        style={{ writingMode: "vertical-rl" }}
      >
        jyotikasinha34@gmail.com
      </motion.a>
      <div className="w-px h-24 bg-border" />
    </motion.div>
  );
};

export default FloatingEmail;
