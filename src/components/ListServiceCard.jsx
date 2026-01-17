import { Sparkles, Leaf, Component } from "lucide-react";
import ServiceCards from "../components/ServicesCards";

const services = [
  {
    icon: Sparkles,
    title: "Tratamientos Faciales",
    description:
      "Procedimientos personalizados para mejorar la calidad de la piel y realzar la belleza natural.",
  },
  {
    icon: Leaf,
    title: "Armonización Facial",
    description:
      "Equilibrio y simetría facial con técnicas seguras y resultados naturales.",
  },
  {
    icon: Component,
    title: "Estética Integral",
    description:
      "Enfoque profesional para acompañar cada etapa del cuidado estético.",
  },
];

const ListServiceCard = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8  md:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCards key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ListServiceCard;