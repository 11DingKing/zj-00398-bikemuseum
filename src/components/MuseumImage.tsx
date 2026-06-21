import { useState } from "react";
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

  const handleError = () => {
    if (!hasError) {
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
