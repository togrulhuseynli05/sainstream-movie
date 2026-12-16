import Image from 'next/image';

export default function Img({ src, alt, className = '', sizes = '260px', priority = false }) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`img-fill ${className}`}
    />
  );
}