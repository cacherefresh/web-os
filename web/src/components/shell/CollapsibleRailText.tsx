"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

export interface CollapsibleRailTextProps {
  text: string;
  /** Tags stay on one line; descriptions show up to three. */
  variant: "tag" | "description";
  className?: string;
  style?: CSSProperties;
}

/**
 * Rail text that truncates with an ellipsis and expands in place when it
 * overflows. The card around it is a separate control, so toggling never
 * selects or opens the app.
 */
export function CollapsibleRailText({ text, variant, className = "", style }: CollapsibleRailTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const [overflowing, setOverflowing] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const singleLine = variant === "tag";
  const isExpanded = overflowing && expanded;
  const baseClass = "min-w-0 max-w-full flex-auto [overflow-wrap:anywhere]";
  const collapsedClass = singleLine ? "truncate" : "line-clamp-3";

  useLayoutEffect(() => {
    const root = rootRef.current;
    const el = textRef.current;
    if (!root || !el) return;

    // Measure the collapsed layout even while expanded, and without the
    // indicator taking up space, so the decision depends only on available width.
    const measure = () => {
      const savedClass = el.className;
      const indicator = indicatorRef.current;
      const savedDisplay = indicator?.style.display ?? "";

      el.className = `${baseClass} ${collapsedClass}`;
      if (indicator) indicator.style.display = "none";

      const overflow = singleLine
        ? el.scrollWidth > el.clientWidth + 1
        : el.scrollHeight > el.clientHeight + 1;

      el.className = savedClass;
      if (indicator) indicator.style.display = savedDisplay;

      setOverflowing(overflow);
      if (!overflow) setExpanded(false);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    window.addEventListener("resize", measure);
    document.fonts?.addEventListener("loadingdone", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      document.fonts?.removeEventListener("loadingdone", measure);
    };
  }, [text, singleLine, collapsedClass]);

  const toggle = () => setExpanded((value) => !value);

  return (
    <span
      ref={rootRef}
      data-rail-text={variant}
      title={singleLine || overflowing ? text : undefined}
      role={overflowing ? "button" : undefined}
      tabIndex={overflowing ? 0 : undefined}
      aria-expanded={overflowing ? isExpanded : undefined}
      onClick={
        overflowing
          ? (e) => {
              e.preventDefault();
              e.stopPropagation();
              toggle();
            }
          : undefined
      }
      onKeyDown={
        overflowing
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                if (!e.repeat) toggle();
              }
            }
          : undefined
      }
      style={style}
      className={`w-full min-w-0 rounded-sm text-left outline-offset-2 focus-visible:outline focus-visible:outline-1 focus-visible:outline-white ${
        singleLine ? (isExpanded ? "flex items-start gap-1" : "flex items-center gap-1") : "flex flex-col"
      } ${overflowing ? "cursor-pointer" : ""} ${className}`}
    >
      <span
        ref={textRef}
        className={`${baseClass} ${isExpanded ? "block whitespace-normal" : collapsedClass}`}
      >
        {text}
      </span>
      {overflowing && (
        <span
          ref={indicatorRef}
          aria-hidden="true"
          className="flex shrink-0 items-center gap-0.5 text-[9px] leading-tight text-white/60"
        >
          {!singleLine && <span>{isExpanded ? "Less" : "More"}</span>}
          <svg
            viewBox="0 0 16 16"
            className={`h-3 w-3 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m4 6 4 4 4-4" />
          </svg>
        </span>
      )}
    </span>
  );
}
