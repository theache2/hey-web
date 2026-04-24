import { useState, useRef, useEffect } from "react";
import { trpc } from "@/providers/trpc";
import VideoCard from "@/components/VideoCard";
import VideoLightbox from "@/components/VideoLightbox";
import type { Video } from "@db/schema";

export default function UltimosTrabajosSection() {
  const { data: featuredVideos } = trpc.video.featured.useQuery();
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [carouselPage, setCarouselPage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const videosPerPage = typeof window !== "undefined" && window.innerWidth < 768 ? 1 : 3;
  const totalPages = featuredVideos ? Math.ceil(featuredVideos.length / videosPerPage) : 1;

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

  const goNext = () => {
    if (carouselPage < totalPages - 1) setCarouselPage((p) => p + 1);
  };

  const goPrev = () => {
    if (carouselPage > 0) setCarouselPage((p) => p - 1);
  };

  const translateX = carouselPage * 100;

  // Default mock videos if none in DB
  const displayVideos = featuredVideos || [];

  return (
    <section
      id="proyectos"
      className="section-divider bg-dots stripes-bg"
      ref={sectionRef}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-[120px]">
        {/* Header */}
        <div className="flex items-end justify-between mb-10 md:mb-16">
          <h2 className="text-headline text-white border-b-4 border-hey-fuchsia inline-block pb-2">
            ULTIMOS TRABAJOS
          </h2>
          {totalPages > 1 && (
            <div className="flex gap-3">
              <button
                onClick={goPrev}
                disabled={carouselPage === 0}
                className="w-12 h-12 border-2 border-white flex items-center justify-center text-white hover:bg-hey-fuchsia hover:text-black hover:border-hey-fuchsia transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                onClick={goNext}
                disabled={carouselPage >= totalPages - 1}
                className="w-12 h-12 border-2 border-white flex items-center justify-center text-white hover:bg-hey-fuchsia hover:text-black hover:border-hey-fuchsia transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Videos grid / carousel */}
        {displayVideos.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-hey-text-muted text-lg">
              Proximamente los mejores proyectos.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden">
            <div
              ref={trackRef}
              className="flex transition-transform duration-500 ease-out gap-5 md:gap-6"
              style={{ transform: `translateX(-${translateX}%)` }}
            >
              {displayVideos.map((video, i) => (
                <div
                  key={video.id}
                  className={`flex-shrink-0 w-full md:w-[calc(33.333%-16px)] transition-all duration-600 ${
                    isVisible
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 translate-x-12"
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <VideoCard
                    video={video}
                    onClick={() => setSelectedVideo(video)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedVideo && (
        <VideoLightbox
          vimeoId={selectedVideo.vimeoId}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </section>
  );
}
