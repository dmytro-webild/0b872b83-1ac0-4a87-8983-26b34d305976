"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { primeVideo } from "@/components/kit/videoPlayback";
import { loadedTime } from "@/components/kit/seekVideo";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

gsap.registerPlugin(ScrollTrigger);

interface ScrollPacedVideoProps {
  videoSrc?: string;
  posterSrc?: string;
  titles?: string[];
  children?: React.ReactNode;
  scrollLength?: string;
  stillOnReducedMotion?: boolean;
  className?: string;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const ZoomWord = ({ word, index, total, enter, leave, origin, reduce }: { word: string; index: number; total: number; enter: MotionValue<number>; leave: MotionValue<number>; origin?: string; reduce: boolean }) => {
  const gap = total > 1 ? Math.min(0.08, 0.5 / (total - 1)) : 0;
  const length = 1 - (total - 1) * gap;
  const grown = useTransform(enter, (v) => clamp01((v - index * gap) / length));
  const gone = useTransform(leave, (v) => clamp01((v - (total - 1 - index) * gap) / length) ** 2);
  const scale = useTransform(() => (reduce ? 1 : grown.get() * (1 + gone.get())));
  const opacity = useTransform(() => grown.get() * (1 - gone.get()));
  const filter = useTransform(() => {
    const blur = 8 * (1 - grown.get() + gone.get());
    return reduce || blur < 0.05 ? "none" : `blur(${blur}px)`;
  });
  const color = useTransform(grown, (v) => (v < 0.999 ? "var(--accent)" : "#ffffff"));
  return (
    <motion.div data-word className="inline-block whitespace-nowrap will-change-transform" style={{ scale, opacity, filter, color, transformOrigin: origin } as MotionStyle}>
      {word}
    </motion.div>
  );
};

const ZoomTitle = ({ text, index, count, progress, reduce }: { text: string; index: number; count: number; progress: MotionValue<number>; reduce: boolean }) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [origins, setOrigins] = useState<string[]>([]);
  const words = text.split(/\s+/).filter(Boolean);
  const intro = useMotionValue(reduce ? 1 : 0);
  const enter = useTransform(() => (index === 0 ? intro.get() : clamp01((progress.get() * count - index + 0.05) / 0.4)));
  const leave = useTransform(progress, (v) => (index === count - 1 ? 0 : clamp01((v * count - index - 0.6) / 0.4)));

  useEffect(() => {
    if (index !== 0 || reduce) return;
    const controls = animate(intro, 1, { duration: 0.8, ease: [0.22, 0.6, 0.36, 1] });
    return () => controls.stop();
  }, [index, intro, reduce]);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const measure = () =>
      setOrigins(Array.from(box.querySelectorAll<HTMLElement>("[data-word]"), (word) => `${box.offsetWidth / 2 - word.offsetLeft}px ${box.offsetHeight / 2 - word.offsetTop}px`));
    measure();
    document.fonts.ready.then(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [text]);

  return (
    <div className="absolute inset-0 flex items-center justify-center px-[6vw]">
      <h2 ref={ref} aria-label={text} className="relative max-w-[13em] text-center text-[clamp(2.5rem,6.5vw,6.5rem)] leading-[1.02] tracking-[-0.02em] text-balance text-white">
        {words.map((word, w) => (
          <div key={w} aria-hidden="true" className="inline">
            {w > 0 && " "}
            <ZoomWord word={word} index={w} total={words.length} enter={enter} leave={leave} origin={origins[w]} reduce={reduce} />
          </div>
        ))}
      </h2>
    </div>
  );
};

const ScrollPacedVideo = ({
  videoSrc,
  posterSrc,
  titles = [],
  children,
  scrollLength = "300vh",
  stillOnReducedMotion = false,
  className = "",
}: ScrollPacedVideoProps) => {
  const reduceMotion = useReducedMotion();
  const still = stillOnReducedMotion && !!reduceMotion;
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const shownTitles = still ? titles.slice(0, 1) : titles;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  useEffect(() => {
    setHasError(false);
    const video = videoRef.current;
    if (!video || !videoSrc) {
      setIsLoaded(true);
      return;
    }

    setIsLoaded(video.readyState >= 2);

    const onReady = () => {
      setIsLoaded(true);
      setHasError(false);
      ScrollTrigger.refresh();
    };
    const onError = () => {
      setHasError(true);
      setIsLoaded(false);
    };

    if (video.readyState < 2) {
      primeVideo(video);
      video.addEventListener("loadeddata", onReady);
      video.addEventListener("canplay", onReady);
    }
    video.addEventListener("error", onError);

    return () => {
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("canplay", onReady);
      video.removeEventListener("error", onError);
    };
  }, [videoSrc]);

  useGSAP(
    () => {
      if (still || !videoSrc || hasError) return;
      const video = videoRef.current;
      const section = sectionRef.current;
      if (!video || !section) return;

      let progress = 0;
      let refreshRaf = 0;
      let cancelled = false;

      const seek = () => {
        const duration = video.duration;
        if (!Number.isFinite(duration) || duration <= 0 || video.seeking) return;
        const maxTime = duration > 0.1 ? duration - 0.05 : duration;
        const target = Math.max(0, Math.min(maxTime, duration * progress));
        const time = loadedTime(video, target);
        if (!video.paused) video.pause();
        if (Math.abs(video.currentTime - time) > 0.02) video.currentTime = time;
      };

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progress = self.progress;
          seek();
        },
        onRefresh: (self) => {
          progress = self.progress;
          seek();
        },
      });

      progress = trigger.progress;
      seek();

      const scheduleRefresh = () => {
        if (cancelled || refreshRaf) return;
        refreshRaf = window.requestAnimationFrame(() => {
          refreshRaf = 0;
          if (!cancelled) ScrollTrigger.refresh();
        });
      };

      const ro = new ResizeObserver(scheduleRefresh);
      ro.observe(document.body);
      ro.observe(section);
      document.fonts?.ready.then(scheduleRefresh);

      const onMeta = () => {
        scheduleRefresh();
        seek();
      };

      video.addEventListener("seeked", seek);
      video.addEventListener("loadedmetadata", onMeta);
      video.addEventListener("canplay", seek);
      video.addEventListener("progress", seek);
      video.addEventListener("suspend", seek);

      return () => {
        cancelled = true;
        if (refreshRaf) window.cancelAnimationFrame(refreshRaf);
        ro.disconnect();
        video.removeEventListener("seeked", seek);
        video.removeEventListener("loadedmetadata", onMeta);
        video.removeEventListener("canplay", seek);
        video.removeEventListener("progress", seek);
        video.removeEventListener("suspend", seek);
      };
    },
    { scope: sectionRef, dependencies: [still, videoSrc, hasError], revertOnUpdate: true }
  );

  return (
    <div ref={sectionRef} className="relative" style={{ height: still ? "100svh" : scrollLength }}>
      <div className={cn("sticky top-0 overflow-hidden w-full h-svh bg-background", className)}>
        {posterSrc && (
          <img
            src={posterSrc}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {videoSrc ? (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            muted
            playsInline
            preload="auto"
            className={cn(
              "absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-[var(--ease-out)]",
              isLoaded && !hasError ? "opacity-100" : "opacity-0"
            )}
          />
        ) : !posterSrc ? (
          <img
            src="https://img.b2bpic.net/free-photo/adult-women-working-office_23-2148499897.jpg"
            alt="modern professional office interior"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : null}
        {shownTitles.length > 0 && (
          <div className="absolute inset-0 z-10 bg-black/40">
            {shownTitles.map((text, i) => (
              <ZoomTitle key={text} text={text} index={i} count={shownTitles.length} progress={scrollYProgress} reduce={!!reduceMotion} />
            ))}
          </div>
        )}
        <motion.div
          className="relative z-10 h-full"
          initial={reduceMotion ? false : { opacity: 0.001, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default ScrollPacedVideo;
