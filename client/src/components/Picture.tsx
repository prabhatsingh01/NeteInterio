import manifest from '../data/images.json';

export type ImageName = keyof typeof manifest;
interface Meta { w: number; h: number; widths: number[]; color?: string }

interface Props { name: ImageName; alt: string; sizes?: string; priority?: boolean; className?: string; fit?: 'cover' | 'contain' }

export function Picture({ name, alt, sizes = '100vw', priority = false, className = '', fit = 'cover' }: Props) {
  const meta = manifest[name] as Meta;
  const set = (ext: string) => meta.widths.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(', ');
  const fallback = meta.widths.find((w) => w >= 800) ?? meta.widths[meta.widths.length - 1];
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img
        src={`/images/${name}-${fallback}.webp`} srcSet={set('webp')} sizes={sizes} width={meta.w} height={meta.h} alt={alt}
        loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding={priority ? 'sync' : 'async'}
        className={`${fit === 'cover' ? 'h-full w-full object-cover' : 'h-auto w-full object-contain'} ${className}`}
        style={fit === 'cover' && meta.color ? { backgroundColor: meta.color } : undefined}
      />
    </picture>
  );
}

export const imageRatio = (name: ImageName) => manifest[name].w / manifest[name].h;
