import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Avatar = { imageSrc: string; imageAlt?: string };
type Logo = { name: string; logoSrc?: string };

type SocialProofAvatarTickerProps = {
  label: string;
  rating?: number;
  avatars: Avatar[];
  logos: Logo[];
  ariaLabel?: string;
  className?: string;
};

const SocialProofAvatarTicker = ({ label, rating = 5, avatars, logos, ariaLabel, className }: SocialProofAvatarTickerProps) => {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const faces = avatars.slice(0, 6);
  const stars = Math.max(0, Math.min(5, Math.round(rating)));
  const repeat = Math.max(1, Math.ceil(12 / Math.max(1, logos.length)));
  const half = Array.from({ length: repeat }, () => logos).flat();
  const track = reduce ? logos : [...half, ...half];

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? label} className={cn("relative border-b border-border py-[clamp(1.75rem,2.4vw,2.25rem)] text-foreground", className)}>
      <motion.div
        initial={reduce ? false : { opacity: 0.001 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: base, ease }}
        className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,2rem)] lg:flex-row lg:items-center lg:gap-[clamp(2rem,4vw,3rem)]"
      >
        <div className="flex shrink-0 items-center gap-3">
          {faces.length > 0 && (
            <div className="flex shrink-0 items-center">
              {faces.map((face, i) => (
                <Media
                  key={`${i}-${face.imageSrc}`}
                  src={face.imageSrc}
                  alt={face.imageAlt ?? ""}
                  loading="lazy"
                  decoding="async"
                  className={cn("relative size-[clamp(2rem,2.6vw,2.25rem)] rounded-full bg-black object-contain p-0.5 ring-1 ring-[color-mix(in_srgb,var(--foreground)_22%,transparent)]", i > 0 && "-ml-[0.625rem]")}
                />
              ))}
            </div>
          )}
          <div className="flex min-w-0 flex-col gap-1">
            {stars > 0 && (
              <div role="img" aria-label={`${stars} out of 5 stars`} className="flex items-center gap-[0.2rem] text-foreground">
                {Array.from({ length: stars }, (_, i) => (
                  <Star key={i} aria-hidden="true" className="size-3 fill-current" strokeWidth={0} />
                ))}
              </div>
            )}
            <p className="whitespace-nowrap text-[length:var(--text-small)] font-medium leading-[1.3] tracking-[-0.01em] text-muted-foreground">{label}</p>
          </div>
        </div>

        <div className="min-w-0 flex-1 overflow-hidden mask-fade-x">
          <ul
            className={cn("flex items-center", reduce ? "flex-wrap justify-center gap-x-[clamp(2rem,4.5vw,4rem)] gap-y-4" : "w-max animate-marquee-horizontal")}
            style={reduce ? undefined : { animationDuration: `${Math.max(20, half.length * 3.5)}s` }}
          >
            {track.map((logo, i) => (
              <li key={i} aria-hidden={!reduce && i >= half.length ? true : undefined} className={cn("flex shrink-0 items-center", !reduce && "pr-[clamp(2rem,4.5vw,4rem)]")}>
                {logo.logoSrc ? (
                  <Media src={logo.logoSrc} alt={logo.name} loading="lazy" decoding="async" className="h-[clamp(1.25rem,2vw,1.75rem)] w-auto max-w-[9rem] object-contain opacity-70 grayscale" />
                ) : (
                  <p className="whitespace-nowrap text-[length:calc(var(--text-body-lg)*1.2)] font-semibold leading-none tracking-[-0.03em] text-muted-foreground">{logo.name}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
};

export default SocialProofAvatarTicker;
