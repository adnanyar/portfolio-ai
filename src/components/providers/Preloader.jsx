"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const LINE = "$ initializing_portfolio...";
const CHAR_MS = 40;
const MIN_MS = 1200;
const HOLD_MS = 300;
const MAX_MS = 8000;

function sampleLoad() {
    const images = [...document.images];
    const loaded = images.filter((image) => image.complete).length;
    const fontsReady = document.fonts?.status === "loaded";
    const docReady = document.readyState === "complete";

    let value = 4;
    if (fontsReady) value += 8;
    value +=
        images.length === 0
            ? docReady
                ? 88
                : 32
            : (loaded / images.length) * 88;

    const complete =
        docReady &&
        fontsReady &&
        (images.length === 0 || loaded === images.length);

    return { value: complete ? 100 : Math.min(99, value), complete };
}

export default function Preloader() {
    const overlayRef = useRef(null);
    const [typed, setTyped] = useState("");
    const [progress, setProgress] = useState(0);
    const [gone, setGone] = useState(false);

    useEffect(() => {
        const overlay = overlayRef.current;
        if (!overlay) return;

        const html = document.documentElement;
        html.style.overflow = "hidden";

        const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        if (reduced) {
            setTyped(LINE);
            setProgress(100);
            const fade = gsap.to(overlay, {
                opacity: 0,
                duration: 0.35,
                delay: 0.12,
                onComplete: () => {
                    html.style.overflow = "";
                    setGone(true);
                },
            });
            return () => fade.kill();
        }

        const started = performance.now();
        const load = { actual: 0, complete: false };
        const shown = { value: 0 };
        const typeObj = { n: 0 };
        let finished = false;
        let raf = 0;

        const complete = () => {
            if (finished) return;
            finished = true;
            cancelAnimationFrame(raf);
            const wait = Math.max(0, MIN_MS - (performance.now() - started));

            gsap.delayedCall(wait / 1000, () => {
                gsap.to(shown, {
                    value: 100,
                    duration: 0.35,
                    ease: "power2.out",
                    onUpdate: () => setProgress(Math.round(shown.value)),
                    onComplete: () => {
                        gsap.delayedCall(HOLD_MS / 1000, () => {
                            gsap.to(overlay, {
                                yPercent: -100,
                                duration: 0.8,
                                ease: "power3.inOut",
                                onComplete: () => {
                                    html.style.overflow = "";
                                    setGone(true);
                                },
                            });
                        });
                    },
                });
            });
        };

        const tick = () => {
            const next = sampleLoad();
            load.actual = next.value;
            load.complete = next.complete;
            if (next.complete || performance.now() - started > MAX_MS) {
                complete();
                return;
            }
            raf = requestAnimationFrame(tick);
        };
        tick();
        document.fonts?.ready.then(tick);

        gsap.to(typeObj, {
            n: LINE.length,
            duration: (LINE.length * CHAR_MS) / 1000,
            ease: "none",
            onUpdate: () => setTyped(LINE.slice(0, Math.round(typeObj.n))),
        });

        gsap.to(shown, {
            value: 92,
            duration: 2.3,
            ease: "power2.out",
            onUpdate: () => {
                setProgress(
                    Math.round(Math.max(shown.value, load.actual * 0.9)),
                );
            },
        });

        return () => {
            finished = true;
            cancelAnimationFrame(raf);
            gsap.killTweensOf([overlay, shown, typeObj]);
            html.style.overflow = "";
        };
    }, []);

    if (gone) return null;

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0E0C0A] will-change-transform"
            role="status"
            aria-live="polite"
            aria-busy={progress < 100}
            aria-label={`Loading ${progress} percent`}
        >
            <div className="flex w-[min(20rem,78vw)] flex-col items-start md:w-[22vw]">
                <p className="font-mono text-[#f4efe3]">
                    <span>{typed}</span>
                    <span className="preloader-cursor text-[#FF8A3D]">▮</span>
                </p>

                <p className="mt-5 font-mono text-[#FF8A3D] md:mt-[1.2vw]">
                    {progress}%
                </p>

                <div
                    className="mt-3 h-px w-full bg-[#332C21] md:mt-[0.7vw] md:h-[2px]"
                    aria-hidden="true"
                >
                    <span
                        className="block h-full bg-[#FF8A3D]"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>
        </div>
    );
}
