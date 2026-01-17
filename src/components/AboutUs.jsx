import { motion } from "framer-motion";
import imagen1 from "../assets/imagen1.webp";
import imagen2 from "../assets/imagen2.webp";

const AboutUs = () => {
  return (
    <section id="sobre-nosotros" className="py-16 scroll-mt-24">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 md:gap-12 items-center">
        <div className="relative px-4 lg:px-0 order-2 lg:order-1">
          <div className="absolute top-12 lg:top-20 left-0 h-40 w-full lg:h-72 lg:w-[680] lg:ml-3 bg-primary -z-10  " />

          <div className="grid grid-cols-2 gap-4 md:ml-5">
            <img
              src={imagen1}
              alt="imagen mujer"
              className="rounded-lg shadow-lg"
            />
            <img
              src={imagen2}
              alt="imagen mujer"
              className="rounded-lg shadow-lg mt-8"
            />
          </div>
        </div>

        <div className="px-4 lg:px-0 order-1 lg:order-2">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="font-body text-primary text-sm md:text-base font-medium"
          >
            Sobre nosotros
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-title text-3xl md:text-4xl mt-2"
          >
            Referentes en estética facial avanzada.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-body text-sm leading-relaxed text-black/60 py-6 max-w-md"
          >
            En Skin & Beauty, creemos que la belleza real comienza con
            una piel saludable y una mente en calma. No buscamos cambiarte,
            buscamos potenciar tu mejor versión a través de tratamientos
            personalizados y tecnología de vanguardia.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
