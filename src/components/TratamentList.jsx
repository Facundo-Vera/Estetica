import { motion } from "framer-motion";
import TreatmentCard from "../components/TratamentCard";
import  tratamientofacial1 from "../assets/tratamientofacial1.webp";
import  profecional1 from "../assets/profecional1.webp";
import  botox1 from "../assets/botox1.webp";
import  instrumentos1 from "../assets/instrumentos1.webp";

const TreatmentList = () => {
  const treatments = [
   {
    title: "Armonización Facial",
    description:
      "Un enfoque integral para equilibrar las facciones, resaltando la belleza natural mediante técnicas de soporte y definición.",
    image:profecional1,
    items: ["Definición Mandibular", "Proyección de Mentón", "Rinomodelación"],
    id:"tratamiento1"
  },
  {
    title: "Toxina Botulínica", 
    description:
      "Tratamiento de precisión diseñado para suavizar líneas de expresión y prevenir signos de envejecimiento con resultados naturales.",
    image: botox1,
    items: ["Frente y Entrecejo", "Patas de Gallo", "Efecto Nefertiti"],
    id:"tratamiento2"
  },
  {
    title: "Ácido Hialurónico",
    description:
      "Restauramos el volumen perdido y la hidratación profunda de los tejidos, logrando una apariencia rejuvenecida y vital.",
    image: instrumentos1,
    items: ["Perfilado de Labios", "Surco Nasogeniano", "Ojeras e Hidratación"],
     id:"tratamiento3"
  },
  {
    title: "Limpieza Facial Profunda",
    description:
      "Protocolo de higiene médica que combina activos puros y tecnología para purificar, descongestionar y renovar la textura cutánea.",
    image: tratamientofacial1,
    items: ["Extracciones", "Peeling Ultrasónico", "Máscara Descongestiva"],
    id:"tratamiento4"
  },
  ];

  return (
    <section className="py-20" id="tratamientos">
      <div className="max-w-5xl mx-auto px-6 space-y-12">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-title mb-4  text-3xl md:text-4xl"
          >
            Experiencias de Bienestar{" "}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="h-[1px] w-20 bg-primary mx-auto opacity-40"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 gap-10">
          {treatments.map((treatment, index) => (
            <TreatmentCard
              key={index}
              title={treatment.title}
              description={treatment.description}
              image={treatment.image}
              items={treatment.items}
              id={treatment.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TreatmentList;
