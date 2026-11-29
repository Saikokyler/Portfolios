"use client";

import { useEffect, useRef, useState } from "react";

type PhotoProps = {
  /** Ruta pública, ej: "/images/hero-1.jpg" */
  src: string;
  alt: string;
  /** Tamaño y layout del contenedor (el espacio queda reservado desde el inicio) */
  className?: string;
  /** Clases extra para la imagen (object-position, etc.) */
  imgClassName?: string;
};

type Status = "loading" | "loaded" | "missing";

/**
 * Imagen con carga progresiva:
 * - El contenedor reserva el espacio desde el inicio (zero layout shift).
 * - Mientras descarga: skeleton gris con shimmer sutil.
 * - Al terminar: fade-in de 300ms.
 * - Si la imagen ya está en caché del navegador, se detecta al montar
 *   (img.complete) para no perder el evento y quedarse en skeleton.
 * - Si el archivo no existe: queda el gris estático.
 */
export default function Photo({
  src,
  alt,
  className = "",
  imgClassName = "",
}: PhotoProps) {
  const [status, setStatus] = useState<Status>("loading");
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Imagen ya descargada (caché) antes de que React adjuntara onLoad
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setStatus("loaded");
    }
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden bg-placeholder ${className}`}
      role="img"
      aria-label={alt}
    >
      {/* Skeleton con shimmer mientras carga */}
      {status === "loading" && (
        <div className="absolute inset-0 overflow-hidden bg-placeholder">
          <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </div>
      )}

      {/* Imagen: el contenedor ya ocupa su lugar, así que no hay salto de layout */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("missing")}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out ${
          status === "loaded" ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
      />
    </div>
  );
}
