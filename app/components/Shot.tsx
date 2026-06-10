import Image from "next/image";

/**
 * Framed, object-fit:cover image used in place of the design's `.ph`
 * placeholders. Works with `output: 'export'` (images are unoptimized).
 */
export default function Shot({
  src,
  alt,
  className = "",
  sizes = "100vw",
  style,
  parallax,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  style?: React.CSSProperties;
  parallax?: string;
}) {
  return (
    <div className={`shot-frame ${className}`.trim()} style={style} data-parallax={parallax}>
      <Image src={src} alt={alt} fill sizes={sizes} style={{ objectFit: "cover" }} />
    </div>
  );
}
