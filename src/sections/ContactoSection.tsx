import { useState, useRef, useEffect } from "react";

export default function ContactoSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Simulamos envio - en produccion conectar con email service
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setStatus("success");
    setForm({ name: "", email: "", message: "" });

    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contacto" className="section-divider stripes-bg" ref={sectionRef}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-[120px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Left column */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-headline">
              <span className="block text-white">ESCRIBINOS</span>
              <span className="block text-hey-fuchsia mt-1">ACA</span>
            </h2>
            <p className="text-base md:text-lg text-hey-text-muted mt-6 max-w-[400px] leading-relaxed">
              Tenes un proyecto en mente? Contanos que necesitas y te damos una
              solucion a la medida.
            </p>

            {/* Social icons */}
            <div className="flex gap-4 mt-10 md:mt-12">
              <a
                href="https://www.instagram.com/hey.comms/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 border-2 border-white flex items-center justify-center text-white hover:bg-hey-fuchsia hover:text-black hover:border-hey-fuchsia transition-all duration-150"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/hey-communications/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 border-2 border-white flex items-center justify-center text-white hover:bg-hey-fuchsia hover:text-black hover:border-hey-fuchsia transition-all duration-150"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right column - Form */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-hey-surface-low border border-hey-surface-high p-6 md:p-10"
            >
              <div className="space-y-6 md:space-y-8">
                <div>
                  <label className="label-bold text-white block mb-3">
                    NOMBRE
                  </label>
                  <input
                    type="text"
                    placeholder="TU NOMBRE"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-transparent border-0 border-b-2 border-white text-white text-base md:text-lg font-body py-3 px-0 outline-none focus:border-hey-fuchsia transition-colors placeholder:text-hey-outline-dark"
                  />
                </div>

                <div>
                  <label className="label-bold text-white block mb-3">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    placeholder="TU EMAIL"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full bg-transparent border-0 border-b-2 border-white text-white text-base md:text-lg font-body py-3 px-0 outline-none focus:border-hey-fuchsia transition-colors placeholder:text-hey-outline-dark"
                  />
                </div>

                <div>
                  <label className="label-bold text-white block mb-3">
                    MENSAJE
                  </label>
                  <textarea
                    placeholder="CONTANOS TU IDEA"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full bg-transparent border-0 border-b-2 border-white text-white text-base md:text-lg font-body py-3 px-0 outline-none focus:border-hey-fuchsia transition-colors resize-none placeholder:text-hey-outline-dark"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-4 bg-hey-fuchsia text-black label-bold hover:bg-white transition-all duration-150 disabled:opacity-50"
                >
                  {status === "sending"
                    ? "ENVIANDO..."
                    : status === "success"
                    ? "MENSAJE ENVIADO!"
                    : "ENVIAR MENSAJE"}
                </button>

                {status === "success" && (
                  <p className="text-hey-green text-sm mt-2 animate-fade-in">
                    Te contactaremos pronto.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-hey-error text-sm mt-2">
                    Hubo un error. Intenta de nuevo.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
