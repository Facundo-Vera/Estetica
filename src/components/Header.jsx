import { motion } from "framer-motion";
import foto4 from "../assets/foto4.webp";
import Button from "./Button";
import Navbar from "./NavBar";


const Header = () => {
  return (
    <section className=" relative w-full overflow-hidden text-black/90 h-[80vh] md:h-[90vh] ">
      <Navbar />
      <div className="relative w-full h-full overflow-hidden">
        <img
          src={foto4}
          className="absolute inset-0 w-full h-full object-cover   object-[25%_30%] md:object-[45%_0%]"
        />

        <div className="relative mt-20 z-10 h-1/2 p-5 md:h-1/2 md:w-3xl flex-col items-center md:p-10 md:mt-24">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-body  text-primary text-sm md:text-base font-extralight  w-50 md:w-full"
          >
            Estética facial profesional
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl leading-tight md:text-6xl mb-4 font-title"
          >
            Armonía facial con <br />
            resultados naturales
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-body text-sm md:text-base font-extralight mb-6 w-50 md:w-full"
          >
            Tratamientos estéticos faciales, enfoque profesional,
            <br /> seguro y resultados armoniosos.
          </motion.p>
          <Button
            title={"Solicitar Turno"}
            background={"bg-primary"}
            bghover={"hover:bg-primary/95"}
            href={"#"}
          />
        </div>
      </div>
      <svg
        className="absolute -bottom-0.5 w-full"
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
      >
        <path
          fill="#ffffff"
          d="
      M0,0
      C240,80 480,80 720,80
      960,80 1200,80 1440,0
      L1440,140
      L0,140
      Z
    "
        />
      </svg>
    </section>
  );
};

export default Header;
