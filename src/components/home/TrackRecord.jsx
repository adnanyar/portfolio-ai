"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";

const FRAME_COUNT = 240;
const FRAME_WIDTH = 1600;
const FRAME_HEIGHT = 556;
const MOBILE_FRAME_WIDTH = 800;

/** Viewport heights of scrolling it takes to play the sequence once. */
const SCROLL_LENGTH = 2.5;
/** Frames fetched at the same time. Enough to stay ahead of a fast scroll. */
const PARALLEL_REQUESTS = 8;
/** Shown as a still when the visitor asks for reduced motion. */
const STILL_FRAME = 90;

const STATS = [
  "30+ projects delivered",
  "10+ technologies",
  "100% remote ready",
  "4+ years experience",
];

const frameSrc = (index, width) =>
  `/frames/track-record/${width}/${String(index + 1).padStart(4, "0")}.webp`;

const loadFrame = (index, width) =>
  new Promise((resolve) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = frameSrc(index, width);
  });

export default function TrackRecord() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const hintsRef = useRef(null);
  const cueRef = useRef(null);
  const progressRef = useRef(null);

  // Lenis owns the scroll position, so ScrollTrigger has to read it on every tick.
  useLenis(() => ScrollTrigger.update());

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d", { alpha: false });
    const frameWidth = window.matchMedia("(min-width: 787px)").matches
      ? FRAME_WIDTH
      : MOBILE_FRAME_WIDTH;

    canvas.width = frameWidth;
    canvas.height = Math.round((frameWidth * FRAME_HEIGHT) / FRAME_WIDTH);

    const frames = new Array(FRAME_COUNT);
    let cancelled = false;

    const paint = (image) =>
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Nothing is pinned in this mode, so there is no scrolling to prompt for.
      gsap.set(hintsRef.current, { autoAlpha: 0 });
      loadFrame(STILL_FRAME, frameWidth).then((image) => {
        if (image && !cancelled) paint(image);
      });

      return () => {
        cancelled = true;
      };
    }

    const sequence = { index: 0 };

    // Highest index with every frame before it downloaded, so a scroll that
    // outruns the network can fall back to the newest frame that exists.
    let loadedThrough = -1;
    let paintedIndex = -1;

    const draw = (index) => {
      let target = Math.min(Math.round(index), loadedThrough);
      while (target >= 0 && !frames[target]) target -= 1;
      if (target < 0 || target === paintedIndex) return;

      paint(frames[target]);
      paintedIndex = target;
    };

    let nextRequest = 0;

    const fetchFrames = async () => {
      while (!cancelled && nextRequest < FRAME_COUNT) {
        const index = nextRequest++;
        frames[index] = await loadFrame(index, frameWidth);
        if (cancelled) return;

        while (frames[loadedThrough + 1] !== undefined) loadedThrough += 1;
        draw(sequence.index);
      }
    };

    const cue = cueRef.current;
    const setBarScale = gsap.quickSetter(progressRef.current, "scaleX");
    let cueShown = true;

    // The prompt has served its purpose the moment they start scrubbing, but it
    // comes back if they scroll to the top of the section again.
    const toggleCue = (shown) => {
      if (shown === cueShown) return;
      cueShown = shown;

      gsap.to(cue, {
        autoAlpha: shown ? 1 : 0,
        y: shown ? 0 : 10,
        duration: 0.45,
        ease: "power2.out",
        overwrite: true,
      });
    };

    const tween = gsap.to(sequence, {
      index: FRAME_COUNT - 1,
      ease: "none",
      snap: "index",
      scrollTrigger: {
        trigger: stageRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * SCROLL_LENGTH}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setBarScale(self.progress);
          toggleCue(self.progress < 0.02);
        },
      },
      onUpdate: () => draw(sequence.index),
    });

    for (let i = 0; i < PARALLEL_REQUESTS; i++) fetchFrames();

    // Display fonts settle after hydration and shift the copy above the stage.
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      gsap.killTweensOf(cue);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section className="relative bg-background">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pt-20 text-center md:max-w-[56vw] md:px-[2.5vw] md:pt-[8vw]">
        <small className="mb-5 flex items-center gap-2 font-sans text-text md:mb-[1.2vw] md:gap-[0.45vw]">
          <span
            className="size-2 shrink-0 bg-text md:size-[0.45vw]"
            aria-hidden="true"
          />
          Track Record
        </small>

        <h2 className="font-display font-semibold uppercase leading-none text-text">
          <span className="block">A track record,</span>
          <span className="block">not just a promise</span>
        </h2>

        <p className="mt-5 max-w-md text-text md:mt-[1.2vw] md:max-w-[34vw]">
          Four years in, thirty-plus projects shipped — the short version before
          you keep scrolling.
        </p>
      </div>

      {/* isolate keeps the canvas blending against this stage's own background,
          whether or not ScrollTrigger currently has it pinned. */}
      <div
        ref={stageRef}
        className="isolate relative flex h-svh items-center bg-background px-6 md:px-[2.5vw]"
      >
        <canvas
          ref={canvasRef}
          width={FRAME_WIDTH}
          height={FRAME_HEIGHT}
          className="mx-auto h-auto w-full max-w-5xl mix-blend-screen md:max-w-[72vw]"
          aria-hidden="true"
        />

        <ul className="sr-only">
          {STATS.map((stat) => (
            <li key={stat}>{stat}</li>
          ))}
        </ul>

        <div
          ref={hintsRef}
          className="pointer-events-none absolute inset-x-0 bottom-10 px-6 md:bottom-[3.5vw] md:px-[2.5vw]"
          aria-hidden="true"
        >
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-5 md:max-w-[72vw] md:gap-[1.4vw]">
            <div
              ref={cueRef}
              className="flex flex-col items-center gap-2 md:gap-[0.6vw]"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted md:text-[0.7vw]">
                Scroll to explore
              </span>
              <span className="relative block h-9 w-px overflow-hidden bg-border md:h-[2.6vw]">
                <span className="animate-scroll-cue absolute inset-x-0 top-0 block h-1/3 bg-primary" />
              </span>
            </div>

            <div className="h-px w-full bg-border">
              <div
                ref={progressRef}
                className="h-full w-full origin-left scale-x-0 bg-primary"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
