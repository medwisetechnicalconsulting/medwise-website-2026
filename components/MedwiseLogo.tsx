import Image from 'next/image';

interface MedwiseLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const SIZES = {
  sm: { px: 36, img: 'h-9 w-9', name: 'text-base', sub: 'text-xs' },
  md: { px: 48, img: 'h-10 w-10 lg:h-12 lg:w-12', name: 'text-[1.0625rem] lg:text-lg', sub: 'text-xs lg:text-[0.8125rem]' },
  lg: { px: 64, img: 'h-16 w-16', name: 'text-xl', sub: 'text-sm' },
};

// The round logo mark plus the company name set in the site font,
// so the name stays readable at header size.
export default function MedwiseLogo({ variant = 'light', size = 'md', showText = true }: MedwiseLogoProps) {
  const s = SIZES[size];
  const dark = variant === 'dark';
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src="/images/medwise-logo.png"
        alt={showText ? '' : 'Medwise Technical Consulting'}
        width={s.px * 2}
        height={s.px * 2}
        priority
        className={`${s.img} shrink-0 rounded-full object-contain`}
      />
      {showText && (
        <span className="flex flex-col leading-none">
          <span className={`${s.name} font-bold tracking-tight ${dark ? 'text-white' : 'text-[hsl(var(--foreground))]'}`}>
            Medwise
          </span>
          <span className={`${s.sub} mt-1 font-medium ${dark ? 'text-white/70' : 'text-[hsl(var(--muted-foreground))]'}`}>
            Technical Consulting
          </span>
        </span>
      )}
    </span>
  );
}
