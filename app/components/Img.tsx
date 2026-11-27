import manifest from "~/data/image-manifest.json";
import { useState, type CSSProperties } from "react";
import { cn } from "~/lib/cn";

type Entry = { w: number; h: number; widths: number[]; avif: boolean; blur: string };
const images = manifest as Record<string, Entry>;

export function imgSrc(name: string, width = 1600) {
  const e = images[name];
  if (!e) return `/img/${name}.webp`;
  if (!e.widths.length) return `/img/${name}.webp`;
  const w = e.widths.find((x) => x >= width) ?? e.widths[e.widths.length - 1];
  return `/img/${name}-${w}.webp`;
}

interface ImgProps {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  style?: CSSProperties;
  /** object-position for the cover crop */
  position?: string;
}

/**
 * Responsive, lazy-loaded image from the optimised set in public/img.
 * Serves AVIF with WebP fallback, sizes from the manifest, and a blurred placeholder.
 */
export function Img({ name, alt, sizes = "100vw", className, imgClassName, priority, style, position }: ImgProps) {
  const e = images[name];
  const [loaded, setLoaded] = useState(false);
  if (!e) {
    return <img src={`/img/${name}.webp`} alt={alt} className={cn(className, imgClassName)} loading="lazy" />;
  }
  const set = (ext: string) => e.widths.map((w) => `/img/${name}-${w}.${ext} ${w}w`).join(", ");
  const fallback = imgSrc(name, 960);
  return (
    <picture
      className={cn("block overflow-hidden", className)}
      style={{
        ...style,
        backgroundImage: e.blur && !loaded ? `url(${e.blur})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: position ?? "center",
      }}
    >
      {e.avif && <source type="image/avif" srcSet={set("avif")} sizes={sizes} />}
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={fallback}
        alt={alt}
        width={e.w}
        height={e.h}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth) setLoaded(true);
        }}
        style={{ objectPosition: position }}
        className={cn(
          "h-full w-full object-cover transition-[opacity,filter] duration-700",
          loaded ? "opacity-100 blur-0" : "opacity-0 blur-md",
          imgClassName,
        )}
      />
    </picture>
  );
}
