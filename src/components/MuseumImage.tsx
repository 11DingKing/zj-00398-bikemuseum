import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { placeholderSvg } from "@/lib/utils";

interface MuseumImageProps {
  src: string;
  alt: string;
  fallback?: string;
  className?: string;
  loading?: "lazy" | "eager";
}

export default function MuseumImage({
  src,
  alt,
  fallback,
  className,
  loading = "lazy",
}: MuseumImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    if (!hasError) {
      if (import.meta.env.DEV) {
        console.warn(
          `[MuseumImage] 图片加载失败，已切换至兜底图：\n  src=${src}\n  alt=${alt}`,
        );
      }
      setImgSrc(fallback || placeholderSvg);
      setHasError(true);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={cn(
        "w-full h-full object-cover",
        hasError && "opacity-90",
        className,
      )}
      loading={loading}
      onError={handleError}
    />
  );
}
