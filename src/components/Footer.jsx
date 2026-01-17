import Button from "./Button";

const Footer = () => {
  return (
    <footer className="bg-[#fafafa] border-t border-black/5 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <h3 className="font-title text-xl mb-4">Skin & Beauty</h3>
          <p className="text-sm text-black/60 leading-relaxed">
            Especialistas en estética facial avanzada. Tratamientos
            personalizados con enfoque profesional.
          </p>
        </div>

        <div>
          <h4 className="font-body font-medium mb-4">Navegación</h4>
          <ul className="space-y-2 text-sm text-black/60">
            <li>
              <a href="#" className="hover:text-primary">
                Inicio
              </a>
            </li>
            <li>
              <a href="sobre-nosotros" className="hover:text-primary">
                Sobre nosotros
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary">
                Tratamientos
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary">
                Contacto
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-body font-medium mb-4">Tratamientos</h4>
          <ul className="space-y-2 text-sm text-black/60">
            <li> Armonización facial</li>
            <li> Botox</li>
            <li> Ácido hialurónico</li>
            <li> Limpieza facial profunda</li>
          </ul>
        </div>

        <div>
          <h4 className="font-body font-medium mb-4">Contacto</h4>
          <p className="text-sm text-black/60 mb-2">info@skyn&beauty.com</p>
          <p className="text-sm text-black/60 mb-6">+54 9 11 1234 5678</p>

         <Button
            title={"Solicitar Turno"}
            background={"bg-primary"}
            bghover={"hover:bg-primary/95"}
            href={"#"}
          />
        </div>
      </div>

      <div className="border-t border-black/5 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-black/40 gap-4">
          <span> © {new Date().getFullYear()} Skin & Beauty. Todos los derechos reservados.</span>

          <div className="flex gap-4">
            <a href="#" className="hover:text-primary">
              Privacidad
            </a>
            <a href="#" className="hover:text-primary">
              Términos
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
