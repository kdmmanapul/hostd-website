"use client";

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

import type { DemoFormSection } from "@/sanity/lib/types";
import { HeadingText } from "./heading-text";

// The demo form is opened from six places across the page — the header, the
// hero, every feature card, and the closing call to action. Context lets those
// stay server components that render a single client button.
const DemoModalContext = createContext<(() => void) | null>(null);

export function useDemoModal() {
  const open = useContext(DemoModalContext);
  if (!open) throw new Error("useDemoModal must be used inside <DemoProvider>");
  return open;
}

type Status = "idle" | "sending" | "sent" | "error";

export function DemoProvider({ content, children }: { content: DemoFormSection; children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  const open = useCallback(() => {
    openerRef.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setStatus("idle");
    // Send focus back where it came from rather than to the top of the page.
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Escape to close, and Tab kept inside the dialog while it is open.
  useEffect(() => {
    if (!isOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close]);

  // Move focus into the dialog once it appears.
  useEffect(() => {
    if (!isOpen) return;
    dialogRef.current?.querySelector<HTMLElement>("input, button")?.focus();
  }, [isOpen, status]);

  async function submitDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");

    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      setStatus("sent");
      form.reset();
    } catch (error) {
      console.error("[demo] submission failed:", error);
      setStatus("error");
    }
  }

  return (
    <DemoModalContext.Provider value={open}>
      {children}
      {isOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={dialogRef}>
            <button className="modal-close" aria-label="Close" onClick={close}>
              ×
            </button>
            {status !== "sent" ? (
              <>
                <p className="section-kicker">{content.kicker}</p>
                <h2 id={titleId}>
                  <HeadingText value={content.heading} />
                </h2>
                <p>{content.copy}</p>
                <form onSubmit={submitDemo}>
                  <label>
                    {content.nameLabel}
                    <input required name="name" placeholder={content.namePlaceholder ?? undefined} />
                  </label>
                  <label>
                    {content.emailLabel}
                    <input required type="email" name="email" placeholder={content.emailPlaceholder ?? undefined} />
                  </label>
                  <label>
                    {content.propertyLabel}
                    <input required name="property" placeholder={content.propertyPlaceholder ?? undefined} />
                  </label>
                  {/* Spam trap: invisible to people, irresistible to bots. */}
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="honeypot"
                  />
                  <button className="button button-dark" type="submit" disabled={status === "sending"}>
                    {content.submitLabel} <span>↗</span>
                  </button>
                  {status === "error" && (
                    <p className="form-error" role="alert">
                      {content.errorCopy}
                    </p>
                  )}
                </form>
              </>
            ) : (
              <div className="success">
                <span>✓</span>
                <h2 id={titleId}>
                  <HeadingText value={content.successHeading} />
                </h2>
                <p>{content.successCopy}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </DemoModalContext.Provider>
  );
}

// A button that opens the modal, usable from server components.
export function DemoButton({ className, children }: { className?: string; children: ReactNode }) {
  const open = useDemoModal();
  return (
    <button className={className} onClick={open}>
      {children}
    </button>
  );
}

// Same, for the places styled as an inline link rather than a button.
export function DemoLink({ className, children }: { className?: string; children: ReactNode }) {
  const open = useDemoModal();
  return (
    <a
      className={className}
      href="#demo"
      onClick={(event) => {
        event.preventDefault();
        open();
      }}
    >
      {children}
    </a>
  );
}
