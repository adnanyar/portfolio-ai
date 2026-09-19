"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { EMAIL } from "@/data/contact";

const BookCallContext = createContext(null);

export function useBookCall() {
  const value = useContext(BookCallContext);
  if (!value) {
    throw new Error("useBookCall must be used within BookCallProvider");
  }
  return value;
}

export function BookCallProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openBookCall = useCallback(() => setOpen(true), []);
  const closeBookCall = useCallback(() => setOpen(false), []);

  return (
    <BookCallContext.Provider value={{ open, openBookCall, closeBookCall }}>
      {children}
      <BookCallModal open={open} onClose={closeBookCall} />
    </BookCallContext.Provider>
  );
}

export function BookCallButton({ className, children = "Book a call" }) {
  const { openBookCall } = useBookCall();

  return (
    <button type="button" onClick={openBookCall} className={className}>
      {children}
      <span aria-hidden="true">→</span>
    </button>
  );
}

function BookCallModal({ open, onClose }) {
  const titleId = useId();
  const nameRef = useRef(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [usedFormSubmit, setUsedFormSubmit] = useState(false);

  useEffect(() => {
    if (!open) return;

    setStatus("idle");
    setError("");
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const focusTimer = requestAnimationFrame(() => nameRef.current?.focus());

    function onKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.documentElement.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setName("");
      setEmail("");
      setMessage("");
      setCompany("");
      setStatus("idle");
      setError("");
      setUsedFormSubmit(false);
    }
  }, [open]);

  async function onSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    setError("");
    setUsedFormSubmit(false);

    const payload = { name, email, message, company };

    try {
      const response = await fetch("/api/book-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus("sent");
        return;
      }

      // Resend not set up, or blocked (e.g. unverified domain) — use FormSubmit.
      if (
        (response.status === 503 && data.code === "NOT_CONFIGURED") ||
        (response.status === 502 && data.code === "RESEND_FAILED")
      ) {
        const formSubmit = await fetch(
          `https://formsubmit.co/ajax/${EMAIL}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name,
              email,
              message,
              _replyto: email,
              _subject: `Book a call — ${name}`,
              _template: "table",
              _captcha: "false",
            }),
          },
        );

        const formData = await formSubmit.json().catch(() => ({}));
        const failed =
          !formSubmit.ok ||
          formData.success === false ||
          formData.success === "false";

        if (failed) {
          setStatus("idle");
          setError(
            formData.message ||
              data.error ||
              "Could not send your message. Please email me directly.",
          );
          return;
        }

        setUsedFormSubmit(true);
        setStatus("sent");
        return;
      }

      setStatus("idle");
      setError(data.error || "Could not send your message. Please try again.");
    } catch {
      setStatus("idle");
      setError("Could not send your message. Please try again.");
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center p-4 sm:items-center md:p-[2vw]"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Close dialog"
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-lenis-prevent
        className="relative z-10 max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-2xl md:max-w-[32vw] md:rounded-[0.8vw] md:p-[2vw]"
      >
        {status === "sent" ? (
          <div className="flex flex-col items-start gap-4 md:gap-[1vw]">
            <small className="flex items-center gap-2 font-mono text-primary md:gap-[0.45vw]">
              <span
                className="size-1.5 shrink-0 rounded-full bg-primary md:size-[0.35vw]"
                aria-hidden="true"
              />
              Sent
            </small>
            <h2
              id={titleId}
              className="font-display text-2xl font-semibold leading-tight text-text md:text-[2vw]!"
            >
              Message received.
            </h2>
            <p className="text-muted md:text-[1vw]!">
              Thanks{name ? `, ${name.split(" ")[0]}` : ""}. I&apos;ll reply to{" "}
              <span className="text-text">{email}</span> within 24 hours.
            </p>
            {usedFormSubmit ? (
              <p className="text-sm text-muted md:text-[0.9vw]!">
                First submission: check spam for a FormSubmit email and click
                Activate once — then messages will reach the inbox.
              </p>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="mt-2 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 font-sans font-semibold text-background md:mt-[0.8vw] md:gap-[0.55vw] md:px-[1.4vw] md:py-[0.65vw]"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-5 md:gap-[1.2vw]">
            <div>
              <small className="flex items-center gap-2 font-mono text-primary md:gap-[0.45vw]">
                <span
                  className="size-1.5 shrink-0 rounded-full bg-primary md:size-[0.35vw]"
                  aria-hidden="true"
                />
                Book a call
              </small>
              <h2
                id={titleId}
                className="mt-3 font-display text-2xl font-semibold leading-tight text-text md:mt-[0.7vw] md:text-[2vw]!"
              >
                Tell me about the project.
              </h2>
              <p className="mt-2 text-sm text-muted md:mt-[0.5vw] md:text-[0.95vw]!">
                Your note goes straight to {EMAIL}. No gatekeeping.
              </p>
            </div>

            <label className="flex flex-col gap-1.5 md:gap-[0.35vw]">
              <span className="font-mono text-xs tracking-wide text-muted uppercase md:text-[0.75vw]!">
                Name
              </span>
              <input
                ref={nameRef}
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="rounded-lg border border-border bg-background px-3 py-2.5 text-text outline-none transition-colors placeholder:text-muted/60 focus:border-primary md:rounded-[0.45vw] md:px-[0.8vw] md:py-[0.55vw] md:text-[1vw]!"
                placeholder="Your name"
              />
            </label>

            <label className="flex flex-col gap-1.5 md:gap-[0.35vw]">
              <span className="font-mono text-xs tracking-wide text-muted uppercase md:text-[0.75vw]!">
                Email
              </span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="rounded-lg border border-border bg-background px-3 py-2.5 text-text outline-none transition-colors placeholder:text-muted/60 focus:border-primary md:rounded-[0.45vw] md:px-[0.8vw] md:py-[0.55vw] md:text-[1vw]!"
                placeholder="you@company.com"
              />
            </label>

            <label className="flex flex-col gap-1.5 md:gap-[0.35vw]">
              <span className="font-mono text-xs tracking-wide text-muted uppercase md:text-[0.75vw]!">
                Message
              </span>
              <textarea
                name="message"
                required
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="resize-y rounded-lg border border-border bg-background px-3 py-2.5 text-text outline-none transition-colors placeholder:text-muted/60 focus:border-primary md:rounded-[0.45vw] md:px-[0.8vw] md:py-[0.55vw] md:text-[1vw]!"
                placeholder="What are you building, and when do you need it?"
              />
            </label>

            {/* Honeypot — hidden from people, visible to naive bots. */}
            <label className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
              Company
              <input
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
              />
            </label>

            {error ? (
              <p className="text-sm text-primary md:text-[0.95vw]!" role="alert">
                {error}
              </p>
            ) : null}

            <div className="mt-1 flex flex-wrap items-center gap-3 md:mt-[0.4vw] md:gap-[0.8vw]">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 font-sans font-semibold text-background disabled:cursor-wait disabled:opacity-70 md:gap-[0.55vw] md:px-[1.4vw] md:py-[0.65vw]"
              >
                {status === "sending" ? "Sending…" : "Send message"}
                {status !== "sending" ? <span aria-hidden="true">→</span> : null}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="text-wipe w-fit cursor-pointer [--wipe-base:var(--muted)]"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
