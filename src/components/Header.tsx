import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    if (isHome) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b-4 border-white ${
        scrolled ? "bg-black" : "bg-black/95"
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-10 h-[72px] max-w-[1440px] mx-auto">
        {/* Logo - text based, fuchsia on transparent */}
        <Link to="/" className="shrink-0">
          <span
            className="font-display font-black italic text-[28px] md:text-[32px] text-hey-fuchsia leading-none select-none"
            style={{ letterSpacing: "-0.02em" }}
          >
            hey!
          </span>
        </Link>

        {/* Nav - always visible horizontally */}
        <nav className="flex items-center gap-3 md:gap-8">
          {isHome ? (
            <>
              <button
                onClick={() => handleNavClick("soluciones")}
                className="label-bold text-white hover:text-hey-fuchsia hover:border-b-2 hover:border-hey-fuchsia pb-1 transition-all duration-100 text-[10px] md:text-[12px]"
              >
                SOLUCIONES
              </button>
              <Link
                to="/proyectos"
                className="label-bold text-white hover:text-hey-fuchsia hover:border-b-2 hover:border-hey-fuchsia pb-1 transition-all duration-100 text-[10px] md:text-[12px]"
              >
                PROYECTOS
              </Link>
              <button
                onClick={() => handleNavClick("contacto")}
                className="label-bold text-white hover:text-hey-fuchsia hover:border-b-2 hover:border-hey-fuchsia pb-1 transition-all duration-100 text-[10px] md:text-[12px]"
              >
                CONTACTANOS
              </button>
            </>
          ) : (
            <>
              <Link
                to="/"
                className="label-bold text-white hover:text-hey-fuchsia hover:border-b-2 hover:border-hey-fuchsia pb-1 transition-all duration-100 text-[10px] md:text-[12px]"
              >
                HOME
              </Link>
              <Link
                to="/proyectos"
                className={`label-bold pb-1 transition-all duration-100 text-[10px] md:text-[12px] ${
                  location.pathname === "/proyectos"
                    ? "text-hey-fuchsia border-b-2 border-hey-fuchsia"
                    : "text-white hover:text-hey-fuchsia hover:border-b-2 hover:border-hey-fuchsia"
                }`}
              >
                PROYECTOS
              </Link>
              <Link
                to="/"
                className="label-bold text-white hover:text-hey-fuchsia hover:border-b-2 hover:border-hey-fuchsia pb-1 transition-all duration-100 text-[10px] md:text-[12px]"
              >
                CONTACTANOS
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
