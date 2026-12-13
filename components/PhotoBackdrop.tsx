import Image from 'next/image';

interface PhotoBackdropProps {
  src: string;
  /** CSS object-position, to keep the subject of the photo in view. */
  position?: string;
  /** Opacity of the navy tint over the photo, 0 to 1. Higher reads better. */
  tint?: number;
}

// A photo behind a section, under a solid navy tint so white text on top
// stays readable. Decorative only: the photos are licensed background images,
// not Medwise projects, so they carry no alt text or caption.
// The parent section needs `relative isolate overflow-hidden`.
export default function PhotoBackdrop({ src, position = 'center', tint = 0.82 }: PhotoBackdropProps) {
  return (
    <div className="absolute inset-0 -z-10" aria-hidden="true">
      <Image src={src} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0" style={{ backgroundColor: `hsl(var(--foreground) / ${tint})` }} />
    </div>
  );
}
