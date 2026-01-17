import { motion } from "framer-motion";


const Button = ({ title, href, background, bghover }) => {
  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.4, ease: "easeOut" }}
      className={`
        relative overflow-hidden
        inline-flex items-center justify-center gap-3
        ${background} ${bghover}
        text-white text-sm
        px-6 py-3
        whitespace-nowrap
        rounded-full
        mt-11
        
      `}
    >
      <span className="relative z-10">{title}</span>
    </motion.a>
  );
};

export default Button;
