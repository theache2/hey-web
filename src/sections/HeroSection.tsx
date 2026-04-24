import { useEffect, useRef, useState } from "react";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  const videoRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Vimeo video background */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full" style={{ paddingBottom: "56.25%" }}>
          <iframe
            ref={videoRef}
            src="https://player.vimeo.com/video/1114921556?background=1&autoplay=1&loop=1&muted=1&playsinline=1"
            className="absolute inset-0 w-full h-full border-0 object-cover"
            allow="autoplay; fullscreen"
            allowFullScreen
            title="Hero Video"
            style={{ width: "100vw", height: "100vh", objectFit: "cover" }}
          />
        </div>
      </div>

      {/* Overlay gradient */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/70 via-black/40 to-black/60" />

      {/* Stripes pattern */}
      <div className="absolute inset-0 z-[2] bg-stripes pointer-events-none mix-blend-overlay" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-[1440px] mx-auto">
        <h1
          className={`text-display transition-all duration-800 ${
            loaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <span className="block text-white">IDEAS Y SOLUCIONES.</span>
          <span className="block text-hey-fuchsia mt-2">TODO EN UNO.</span>
        </h1>

        <div
          className={`mt-8 md:mt-10 transition-all duration-600 delay-300 ${
            loaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <button
            onClick={() =>
              document
                .getElementById("soluciones")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-block px-8 md:px-10 py-4 border-2 border-white text-white label-bold bg-transparent hover:bg-hey-fuchsia hover:text-black hover:border-hey-fuchsia transition-all duration-150"
          >
            MIRÁ LO QUE HACEMOS.
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 transition-all duration-600 delay-500 ${
          loaded ? "opacity-60" : "opacity-0"
        }`}
      >
        <div className="w-6 h-10 border-2 border-white/40 flex items-start justify-center p-1.5">
          <div className="w-1 h-2.5 bg-white/70 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
