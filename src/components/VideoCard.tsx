import type { Video } from "@db/schema";

interface VideoCardProps {
  video: Video;
  onClick: () => void;
  className?: string;
}

export default function VideoCard({ video, onClick, className = "" }: VideoCardProps) {
  const thumbnail =
    video.thumbnailUrl || video.vimeoThumbnailUrl || "/images/hero-poster.jpg";

  return (
    <div
      onClick={onClick}
      className={`cursor-pointer border border-hey-surface-high hover:border-hey-fuchsia transition-all duration-150 group ${className}`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden img-zoom-container">
        <img
          src={thumbnail}
          alt={video.title}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-400"
          loading="lazy"
        />
        {/* Vimeo badge */}
        <div className="absolute top-3 right-3 bg-black border border-white px-2 py-1 flex items-center gap-1.5">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
            <polygon points="5,3 19,12 5,21" />
          </svg>
          <span className="label-bold text-white text-[10px]">VIMEO</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 md:p-5 bg-hey-surface-low">
        <h3 className="font-display font-bold text-base md:text-lg text-white uppercase tracking-tight mb-1.5 line-clamp-1">
          {video.title}
        </h3>
        {video.description && (
          <p className="text-sm text-hey-text-muted line-clamp-2 leading-relaxed">
            {video.description}
          </p>
        )}
      </div>
    </div>
  );
}
