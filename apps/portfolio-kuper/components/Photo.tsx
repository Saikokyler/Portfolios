import fs from "node:fs";
import path from "node:path";

type PhotoProps = {
  /** Ruta pública, ej: "/images/hero-1.jpg" */
  src: string;
  alt: string;
  /** Clases de tamaño y layout */
  className?: string;
  /** Clases extra para la imagen (object-position, etc.) */
  imgClassName?: string;
};

/**
 * Renderiza la imagen si existe en /public; si no, deja el espacio vacío
 * con un fondo neutro (para reemplazar cuando lleguen las fotos reales).
 */
export default function Photo({
  src,
  alt,
  className = "",
  imgClassName = "",
}: PhotoProps) {
  const exists = fs.existsSync(path.join(process.cwd(), "public", src));

  if (!exists) {
    return <div className={`bg-placeholder ${className}`} aria-label={alt} role="img" />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`object-cover ${className} ${imgClassName}`}
    />
  );
}
