import { motion } from "framer-motion";

const ServiceCard = ({ service }) => {
  const { icon: Icon, title, description } = service;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="group rounded-2xl border border-black/5 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
        <Icon size={28} strokeWidth={1.2} className="text-primary" />
      </div>

      <h3 className="mb-3 font-title text-xl text-black/90">{title}</h3>

      <p className="font-body text-sm leading-relaxed text-black/60">
        {description}
      </p>
    </motion.div>
  );
};

export default ServiceCard;
