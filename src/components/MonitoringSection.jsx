import { motion } from "framer-motion";
// import profecional1 from '../assets/profecional1.webp'

const MonitoringSection = () => {
  return (
    <section className="py-16 bg-white scroll-mt-24" id="seguimiento">
         <div className=" px-4 lg:px-7">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="font-body text-primary text-sm md:text-base font-medium"
          >
            Seguimiento
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-title text-3xl md:text-4xl mt-2"
          >
            Protocolos de Excelencia y Cuidado Integral
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-body text-sm leading-relaxed text-black/60 py-6 max-w-md"
          >
           Combinamos la precisión técnica con una atención personalizada para garantizar una experiencia de bienestar única y resultados que perduran en el tiempo.
          </motion.p>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 lg:gap-x-12 p-8 max-w-7xl mx-auto">
        <div className="flex items-start lg:gap-4">
          <span className="text-primary italic text-5xl lg:text-7xl leading-none">
            01
          </span>
          <div className="border-l border-primary pl-4 ml-2">
            <h3 className="text-lg lg:text-xl font-title font-bold mb-2 uppercase tracking-tight">
              Diagnóstico Gratuito
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Analizamos cada detalle de tu piel para garantizar un plan de
              cuidado efectivo y muy seguro.
            </p>
          </div>
        </div>

        <div className="flex items-start lg:gap-4">
          <span className="text-primary italic text-5xl lg:text-7xl leading-none">
            02
          </span>
          <div className="border-l border-primary pl-4 ml-2">
            <h3 className="text-lg lg:text-xl font-title font-bold mb-2 uppercase tracking-tight">
              Plan a Medida
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Creamos una rutina y tratamiento exclusivo para potenciar tu
              belleza natural día tras día.
            </p>
          </div>
        </div>

        <div className="flex items-start lg:gap-4">
          <span className="text-primary italic text-5xl lg:text-7xl leading-none">
            03
          </span>
          <div className="border-l border-primary pl-4 ml-2">
            <h3 className="text-lg lg:text-xl font-title font-bold mb-2 uppercase tracking-tight">
              Seguimiento Continuo
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Te acompañamos en cada etapa para asegurar los mejores resultados
              a largo plazo con vos.
            </p>
          </div>
        </div>

        <div className="flex items-start lg:gap-4">
          <span className="text-primary italic text-5xl lg:text-7xl leading-none">
            04
          </span>
          <div className="border-l border-primary pl-4 ml-2">
            <h3 className="text-lg lg:text-xl font-title font-bold mb-2 uppercase tracking-tight">
              Excelencia Médica
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Integramos las últimas tendencias globales en estética para
              renovar tu piel profundamente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MonitoringSection;
