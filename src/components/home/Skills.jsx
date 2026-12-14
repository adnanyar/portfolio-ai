"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

const IMAGE_BASE = "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio";
const AUTOPLAY_MS = 6000;

const SKILLS = [
  {
    id: "frontend",
    label: "Frontend & Web",
    title: "Frontend & Web",
    note: "The interface is the first thing they judge you on.",
    image: `${IMAGE_BASE}/Laptop_screen_glowing_in_dark_202608290334.jpeg`,
    stack: [
      "React",
      "Next.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
    ],
    capabilities: [
      "Responsive & Mobile-First Design",
      "Web Accessibility",
      "Frontend Performance Optimization",
      "REST API Integration",
      "Reusable React Components",
      "Client-Side State & Data Flow",
      "Pixel-Accurate UI from Figma",
      "Cross-Viewport Layouts",
    ],
  },
  {
    id: "uiux",
    label: "UI / UX & Prototyping",
    title: "UI / UX & Prototyping",
    note: "Pretty is not enough. It has to make sense.",
    image: `${IMAGE_BASE}/Monitor_glowing_in_dark_room_202608291735.jpeg`,
    stack: ["Figma", "Design Systems", "Sketch", "Illustrator", "Canva"],
    capabilities: [
      "Wireframing",
      "Interactive Prototyping",
      "Usability Testing",
      "Design Systems & Style Guides",
      "User Flows & Conversational UI",
      "Mobile-First High-Fidelity Screens",
      "Developer Handoff",
      "Iterative Design Reviews",
    ],
  },
  {
    id: "backend",
    label: "Backend & Languages",
    title: "Backend, Languages & Data",
    note: "Enough of the stack to ship features without getting stuck.",
    image: `${IMAGE_BASE}/Stacked_hard_drives_in_room_202608291543.jpeg`,
    stack: ["Python", "FastAPI", "C++", "MySQL", "OOP"],
    capabilities: [
      "REST API Consumption & Integration",
      "MySQL Data Handling",
      "Object-Oriented Programming",
      "Data Structures",
      "Lightweight Backend Services",
      "SRS & Feature Architecture",
    ],
  },
  {
    id: "workflow",
    label: "Tools & Workflow",
    title: "Tools & Workflow",
    note: "Good process keeps the UI shipping on schedule.",
    image: `${IMAGE_BASE}/Hands_typing_on_mechanical_keyboard_202608291722.jpeg`,
    stack: ["Git", "GitHub", "JIRA", "Agile", "Code Reviews"],
    capabilities: [
      "Git & GitHub Collaboration",
      "Agile Sprint Ceremonies",
      "JIRA Task Tracking",
      "Code Reviews",
      "Modular Coding Standards",
      "Cross-Team Design–Dev Collaboration",
    ],
  },
  {
    id: "systems",
    label: "Additional Systems",
    title: "Additional Systems Experience",
    note: "CS fundamentals applied beyond the browser.",
    image: `${IMAGE_BASE}/Monitor_displaying_overlapping_b__2K_202608291754.jpeg`,
    stack: ["Native Android", "ESP32", "AD8232", "LSTM"],
    capabilities: [
      "Native Android Interfaces",
      "Time-Series Anomaly Detection",
      "LSTM Autoencoders",
      "ESP32 Sensor Pipelines",
      "ECG Signal Early-Warning UI",
      "Cross-Platform Learning App Design",
    ],
  },
  {
    id: "product",
    label: "Product Focus",
    title: "Product Focus",
    note: "Different problem, different product — same care every time.",
    image: `${IMAGE_BASE}/Light_trail_sweeping_across_desk_202608291749.jpeg`,
    stack: ["CRM UIs", "AI Product UI", "E-Learning", "Dashboards"],
    capabilities: [
      "Lead Management & CRM Frontends",
      "AI Chatbot Product UI",
      "E-Learning App Screens",
      "Course Discovery & Progress Dashboards",
      "Accessible Web Applications",
      "User-Centered Web Products",
    ],
  },
];

export default function Skills() {
  const [activeId, setActiveId] = useState(SKILLS[0].id);
  // The image only wipes in once it has actually decoded, otherwise the reveal
  // plays over an empty box while the file is still downloading. Until then the
  // outgoing image stays behind it so the panel never goes blank.
  const [revealedSrc, setRevealedSrc] = useState(null);
  const [previousSrc, setPreviousSrc] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [tabsVertical, setTabsVertical] = useState(false);
  // Mirrors revealedSrc so selectSkill can read it without listing it as a
  // dependency, which would restart the autoplay timer on every image load.
  const revealedSrcRef = useRef(null);
  const remainingRef = useRef(AUTOPLAY_MS);
  const panelRef = useRef(null);
  const tabRefs = useRef({});
  const tabStripRef = useRef(null);

  const activeIndex = SKILLS.findIndex((skill) => skill.id === activeId);
  const active = SKILLS[activeIndex];
  const number = String(activeIndex + 1).padStart(2, "0");
  const isRevealed = revealedSrc === active.image;
  const isCountingDown = isInView && !isPaused;

  const selectSkill = useCallback((id) => {
    if (id === activeId) return;

    // Fall back to the image already on screen if the incoming one never
    // finished loading before another tab was clicked.
    setPreviousSrc((current) => revealedSrcRef.current ?? current);
    setRevealedSrc(null);
    setActiveId(id);
  }, [activeId]);

  function markRevealed(src) {
    revealedSrcRef.current = src;
    setRevealedSrc(src);
  }

  function onTabListKeyDown(event) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") {
      return;
    }

    event.preventDefault();
    const last = SKILLS.length - 1;
    let next = activeIndex;

    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = activeIndex === last ? 0 : activeIndex + 1;
    } else {
      next = activeIndex === 0 ? last : activeIndex - 1;
    }

    selectSkill(SKILLS[next].id);
    requestAnimationFrame(() => {
      tabRefs.current[SKILLS[next].id]?.focus();
    });
  }

  // Only run the carousel while the panel is on screen.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 },
    );

    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 787px)");
    const sync = () => setTabsVertical(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  // Keep the active tab visible in the horizontal strip on small screens.
  useEffect(() => {
    const tab = tabRefs.current[activeId];
    const strip = tabStripRef.current;
    if (!tab || !strip) return;

    const tabLeft = tab.offsetLeft;
    const tabRight = tabLeft + tab.offsetWidth;
    const viewLeft = strip.scrollLeft;
    const viewRight = viewLeft + strip.clientWidth;
    const pad = 24;

    if (tabLeft < viewLeft + pad) {
      strip.scrollTo({ left: Math.max(0, tabLeft - pad), behavior: "smooth" });
    } else if (tabRight > viewRight - pad) {
      strip.scrollTo({
        left: tabRight - strip.clientWidth + pad,
        behavior: "smooth",
      });
    }
  }, [activeId]);

  // Give every slide the full duration. Declared above the countdown so its
  // setup runs first when activeIndex changes.
  useEffect(() => {
    remainingRef.current = AUTOPLAY_MS;
  }, [activeIndex]);

  useEffect(() => {
    if (!isCountingDown) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const startedAt = Date.now();
    const timer = setTimeout(() => {
      const nextIndex = (activeIndex + 1) % SKILLS.length;
      selectSkill(SKILLS[nextIndex].id);
    }, remainingRef.current);

    return () => {
      clearTimeout(timer);
      // Pausing freezes the number's fill part-way, so bank the time left to
      // resume with instead of restarting a whole cycle.
      remainingRef.current = Math.max(
        0,
        remainingRef.current - (Date.now() - startedAt),
      );
    };
  }, [activeIndex, selectSkill, isCountingDown]);

  return (
    <section
      id="skills"
      className="relative bg-background px-3 py-20 md:px-[2.5vw] md:py-[6vw]"
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-[2vw]">
        <small className="flex items-center gap-2 font-sans font-semibold text-text md:gap-[0.45vw]">
          <span
            className="size-2 shrink-0 bg-primary md:size-[0.45vw]"
            aria-hidden="true"
          />
          Skills &amp; Expertise
        </small>

        <div className="md:text-right">
          <small className="flex items-center gap-2 font-mono text-primary md:justify-end md:gap-[0.5vw]">
            <span
              className="size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px_var(--primary)] md:size-[0.35vw] md:shadow-[0_0_0.4vw_var(--primary)]"
              aria-hidden="true"
            />
            Available for work
          </small>
          <p className="mt-1 font-semibold text-text md:mt-[0.3vw]">
            Figma to React, end to end.
          </p>
        </div>
      </div>

      <h2 className="mt-5 font-display font-bold uppercase leading-[1.05] md:mt-[3.5vw]">
        <span className="block text-muted">Everyone says</span>
        <span className="block pl-3 text-muted md:pl-[4vw]">Pixel-perfect</span>
        <span className="block pl-6  text-primary md:pl-[8vw]">
          Few design it
        </span>
        <span className="block pl-3 text-text md:pl-[4vw]">
          And ship in React
        </span>
      </h2>

      <div
        ref={panelRef}
        onFocusCapture={(event) => {
          // Keyboard focus only. A mouse click also focuses the button, and
          // pausing on that would stall the carousel until the next click.
          if (event.target.matches(":focus-visible")) setIsPaused(true);
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsPaused(false);
          }
        }}
        className="mt-12 grid grid-cols-1 gap-5 md:mt-[4vw] md:grid-cols-[1fr_2.45fr] md:gap-[2vw]"
      >
        {/* `contents` lets tabs / note / panel share one mobile order. */}
        <div className="contents md:flex md:min-w-0 md:flex-col">
          <div className="order-1 min-w-0 md:order-0">
            <div
              ref={tabStripRef}
              role="tablist"
              aria-label="Skill categories"
              aria-orientation={tabsVertical ? "vertical" : "horizontal"}
              onKeyDown={onTabListKeyDown}
              className="relative flex gap-1 overflow-x-auto overscroll-x-contain px-6 pb-3 scrollbar-none snap-x snap-mandatory touch-pan-x md:mx-0 md:flex-col md:gap-[0.35vw] md:overflow-visible md:px-0 md:pb-0 md:snap-none"
            >
              {SKILLS.map((skill) => {
                const isActive = skill.id === activeId;

                return (
                  <button
                    key={skill.id}
                    ref={(node) => {
                      tabRefs.current[skill.id] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`skill-tab-${skill.id}`}
                    aria-selected={isActive}
                    aria-controls="skill-panel"
                    data-active={isActive ? "true" : undefined}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectSkill(skill.id)}
                    className="text-wipe snap-start w-fit shrink-0 cursor-pointer px-1 py-2.5 text-left font-display text-base font-semibold whitespace-nowrap md:px-0 md:py-[0.2vw] md:whitespace-normal md:text-[1.1vw]!"
                  >
                    {skill.label}
                  </button>
                );
              })}
            </div>

            <div
              className="h-0.5 w-full overflow-hidden rounded-full bg-border md:hidden"
              aria-hidden="true"
            >
              <div
                key={active.id}
                className="animate-skill-progress h-full w-full bg-primary"
                style={{
                  animationDuration: `${AUTOPLAY_MS}ms`,
                  animationPlayState: isCountingDown ? "running" : "paused",
                }}
              />
            </div>
          </div>

          <p
            key={active.id}
            className="animate-skill-swap order-3 mt-1 text-sm leading-relaxed font-sans text-muted md:order-0 md:mt-auto md:text-[1vw]!"
          >
            {active.note}
          </p>
        </div>

        <div
          id="skill-panel"
          role="tabpanel"
          aria-labelledby={`skill-tab-${active.id}`}
          className="order-2 min-w-0 overflow-hidden rounded-xl bg-card md:order-0 md:grid md:grid-cols-[1.7fr_1fr] md:overflow-visible md:rounded-none"
        >
          <div className="relative min-w-0">
            <div className="relative aspect-5/4 w-full sm:aspect-4/3 md:aspect-auto md:h-[35vw]">
              <div className="absolute inset-0 overflow-hidden">
                {previousSrc && previousSrc !== active.image ? (
                  <Image
                    src={previousSrc}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 787px) 100vw, 45vw"
                    className="object-cover"
                  />
                ) : null}

                <Image
                  key={active.image}
                  src={active.image}
                  alt={active.title}
                  fill
                  sizes="(max-width: 787px) 100vw, 45vw"
                  onLoad={() => markRevealed(active.image)}
                  onError={() => markRevealed(active.image)}
                  className={`object-cover ${
                    isRevealed ? "animate-skill-reveal" : "opacity-0"
                  }`}
                />

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-card via-card/55 to-transparent md:hidden"
                  aria-hidden="true"
                />
              </div>

              <h3
                key={`${active.id}-title`}
                className="pointer-events-none absolute bottom-4 left-4 z-10 max-w-[min(14rem,72%)] font-display text-[1.25rem] font-semibold leading-[1.1] text-text sm:text-[1.45rem] md:bottom-[40%] md:left-[-3.5vw] md:max-w-[10em] md:text-[3.5vw]!"
              >
                {active.title.split(" ").map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    className="mr-[0.25em] mb-[-0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom last:mr-0"
                  >
                    <span
                      className="animate-word-rise inline-block"
                      style={{ animationDelay: `${index * 0.08}s` }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </h3>
            </div>

            <ul
              key={`${active.id}-stack`}
              className="animate-skill-swap relative z-10 flex flex-wrap gap-y-1.5 px-4 py-3 md:pointer-events-none md:absolute md:inset-x-auto md:bottom-[1.2vw] md:left-auto md:right-[1.2vw] md:w-2/5 md:justify-end md:gap-y-[0.4vw] md:px-0 md:py-0"
            >
              {active.stack.map((tech) => (
                <li
                  key={tech}
                  className="-ml-2 rounded-full border border-muted bg-[#1B1712]/60 px-2.5 py-1 font-mono text-[10px]! text-text backdrop-blur-sm first:ml-0 md:ml-[-0.4vw] md:px-[0.7vw] md:py-[0.2vw] md:text-[0.75vw]! md:first:ml-0"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6 p-4 pt-1 md:gap-0 md:p-[1.2vw]">
            <ul
              key={`${active.id}-capabilities`}
              className="animate-skill-swap space-y-2.5 md:space-y-[0.6vw]"
            >
              {active.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="font-sans text-sm leading-snug text-text md:text-[1vw]!"
                >
                  {capability}
                </li>
              ))}
            </ul>

            <p
              key={`${active.id}-number`}
              className="animate-number-fill mt-2 self-end font-display text-4xl font-bold leading-none sm:text-5xl md:mt-auto md:text-[5.5vw]!"
              style={{
                animationDuration: `${AUTOPLAY_MS}ms`,
                animationPlayState: isCountingDown ? "running" : "paused",
              }}
              aria-hidden="true"
            >
              {number}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
