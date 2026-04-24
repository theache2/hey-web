import { useEffect, useRef, useState } from "react";
import { trpc } from "@/providers/trpc";

export default function SolucionesSection() {
  const { data: services } = trpc.service.list.useQuery();
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = Number((entry.target as HTMLElement).dataset.index);
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set(prev).add(id));
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }
    );

    const cards = sectionRef.current?.querySelectorAll("[data-index]");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [services]);

  const defaultServices = [
    {
      id: 1,
      title: "ACTIVACIONES BTL",
      description:
        "Creamos experiencias fisicas que conectan marcas con personas. Desde activaciones de calle y sampling hasta stunts de alto impacto, generamos interaccion real con tu audiencia.",
      imageUrl: "/images/service-btl.jpg",
    },
    {
      id: 2,
      title: "DISENO INTEGRAL Y BRANDING",
      description:
        "Desarrollamos identidades visuales completas. Logo, paleta de color, tipografias, manual de marca y todas las piezas graficas para comunicar con coherencia.",
      imageUrl: "/images/service-branding.jpg",
    },
    {
      id: 3,
      title: "DESARROLLOS TECH",
      description:
        "Realidad aumentada, apps interactivas, instalaciones digitales y experiencias inmersivas. Llevamos tu marca al siguiente nivel con innovacion digital.",
      imageUrl: "/images/service-tech.jpg",
    },
    {
      id: 4,
      title: "PRODUCCION DE EVENTOS",
      description:
        "Concepcion, logistica y ejecucion integral de eventos corporativos, lanzamientos y festivales. Cuidamos cada detalle para que tu evento sea memorable.",
      imageUrl: "/images/service-events.jpg",
    },
  ];

  const displayServices = services?.length ? services : defaultServices;

  return (
    <section id="soluciones" className="section-divider bg-dots" ref={sectionRef}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-[120px]">
        <h2 className="text-headline text-white border-b-4 border-hey-fuchsia inline-block pb-2 mb-10 md:mb-16">
          SOLUCIONES
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {displayServices.map((service, i) => (
            <div
              key={service.id}
              data-index={i}
              className={`border-2 border-white overflow-hidden transition-all duration-600 ${
                visibleCards.has(i)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Image - smaller, compact */}
              <div className="relative aspect-[16/9] overflow-hidden img-zoom-container">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
              </div>

              {/* Content */}
              <div className="p-5 md:p-6 bg-hey-surface-low">
                <span className="label-bold text-hey-fuchsia block mb-3">
                  {service.title}
                </span>
                <p className="text-sm md:text-base text-hey-text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
