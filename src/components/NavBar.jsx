import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);

  return (
    <nav className="flex justify-center ">
      <header
        className="
          fixed  z-50 w-full lg:w-6xl 
          bg-white/80 backdrop-blur-md
          border-b border-black/5
          text-black
          lg:rounded-full
          lg:m-5
        "
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-24">
          <span className="text-xl font-title  tracking-wide">
            Skin & Beauty.
          </span>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-black/70 hover:text-black transition">
              Inicio
            </a>

            <a href="#sobre-nosotros" className="text-black/70 hover:text-black transition">
              Sobre nosotros
            </a>
 <a href="#seguimiento" className="text-black/70 hover:text-black transition">
              Seguimiento
            </a>
            <div className="relative group">
              <button className="flex items-center gap-1 text-black/70 hover:text-black transition">
                Tratamientos
                <span className="text-sm">▾</span>
              </button>

              <div
                className="
                  absolute left-0 top-full mt-2 w-48
                  rounded-xl bg-white shadow-xl
                  opacity-0 invisible
                  group-hover:opacity-100 group-hover:visible
                  transition-all duration-200
                "
              >
                <a
                  href="#tratamiento1"
                  className="block px-4 py-3 text-sm text-black/70 hover:bg-black/5 hover:text-black transition"
                >
                  Armonización facial
                </a>
                <a
                  href="#tratamiento2"
                  className="block px-4 py-3 text-sm text-black/70 hover:bg-black/5 hover:text-black transition"
                >
                  Botox
                </a>
                <a
                  href="#tratamiento3"
                  className="block px-4 py-3 text-sm text-black/70 hover:bg-black/5 hover:text-black transition"
                >
                  Ácido hialurónico
                </a>
                <a
                  href="#tratamiento4"
                  className="block px-4 py-3 text-sm text-black/70 hover:bg-black/5 hover:text-black transition"
                >
                  Limpieza facial profunda
                </a>
              
              </div>
            </div>
          </nav>

          <button onClick={() => setOpen(true)} className="md:hidden">
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => {
          setOpen(false);
          setOpenDropdown(false);
        }}
      />

      <aside
        className={`fixed top-0 right-0 z-50 h-full w-72
          bg-white text-black shadow-2xl
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex h-16 items-center justify-end px-4">
          <button onClick={() => setOpen(false)} className="text-xl">
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-4 px-6 pt-4 text-lg">
          <a
            href="#"
            onClick={() => setOpen(false)}
            className="text-black/70 hover:text-black transition"
          >
            Inicio
          </a>

          <a
            href="#sobre-nosotros"
            onClick={() => setOpen(false)}
            className="text-black/70 hover:text-black transition"
          >
            Sobre nosotros
          </a>
           <a
            href="#seguimiento"
            onClick={() => setOpen(false)}
            className="text-black/70 hover:text-black transition"
          >
           Seguimiento
          </a>

          <button
            onClick={() => setOpenDropdown(!openDropdown)}
            className="flex items-center justify-between text-black/70 hover:text-black transition"
          >
            Tratamientos
            <span
              className={`transition-transform ${
                openDropdown ? "rotate-180" : ""
              }`}
            >
              ▾
            </span>
          </button>

          <div
            className={`ml-4 flex flex-col gap-2 overflow-hidden transition-all duration-300 ${
              openDropdown ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <a href="#tratamiento1" onClick={() => setOpen(false)}>
              Armonización facial
            </a>
            <a href="#tratamiento2" onClick={() => setOpen(false)}>
              Botox
            </a>
            <a href="#tratamiento3" onClick={() => setOpen(false)}>
              Ácido hialurónico
            </a>
            <a href="#tratamiento4" onClick={() => setOpen(false)}>
              Limpieza facial profunda
            </a>
          
          </div>
        </nav>
      </aside>
    </nav>
  );
};

export default Navbar;
