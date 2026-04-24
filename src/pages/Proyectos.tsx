import { useState, useRef, useEffect } from "react";
import { trpc } from "@/providers/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VideoCard from "@/components/VideoCard";
import VideoLightbox from "@/components/VideoLightbox";
import type { Video } from "@db/schema";

export default function Proyectos() {
  const { data: allVideos, isLoading } = trpc.video.list.useQuery();
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-hey-bg">
      <Header />

      <main className="pt-[100px] md:pt-[120px]">
        {/* Page Header */}
        <section className="bg-dots stripes-bg border-b-4 border-white">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <h1 className="text-display text-white border-b-4 border-hey-fuchsia inline-block pb-3">
              PROYECTOS
            </h1>
            <p className="text-base md:text-lg text-hey-text-muted mt-6 max-w-[600px] leading-relaxed">
              Trabajos seleccionados que muestran lo que hacemos. Cada proyecto
              es una historia de creatividad, estrategia y ejecucion impecable.
            </p>
          </div>
        </section>

        {/* Videos Grid */}
        <section className="bg-hey-bg" ref={sectionRef}>
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12 md:py-20">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="border border-hey-surface-high animate-pulse"
                  >
                    <div className="aspect-[16/10] bg-hey-surface-low" />
                    <div className="p-5 bg-hey-surface-low space-y-3">
                      <div className="h-5 bg-hey-surface-high w-2/3" />
                      <div className="h-4 bg-hey-surface-high w-full" />
                    </div>
                  </div>
                ))}
              </div>
            ) : allVideos && allVideos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {allVideos.map((video, i) => (
                  <div
                    key={video.id}
                    className={`transition-all duration-500 ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${Math.min(i * 80, 600)}ms` }}
                  >
                    <VideoCard
                      video={video}
                      onClick={() => setSelectedVideo(video)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 md:py-32">
                <p className="text-hey-text-muted text-lg md:text-xl mb-4">
                  Aun no hay proyectos cargados.
                </p>
                <p className="text-hey-text-muted text-sm">
                  Los videos que agregues desde el panel de administracion
                  apareceran aqui.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

      {/* Lightbox */}
      {selectedVideo && (
        <VideoLightbox
          vimeoId={selectedVideo.vimeoId}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </div>
  );
}
