"use client";

import React, { useRef, useState } from "react";
import { Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import type { FieldConfig } from "@/lib/fieldEngine";
import { soundEngine } from "@/lib/renderjoy/sound-engine";

interface SpatialFormStageProps {
  config: FieldConfig;
}

export function SpatialFormStage({ config }: SpatialFormStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 40 });
  const [promptText, setPromptText] = useState(
    "Type here to watch field-sizing: content expand smoothly without JavaScript..."
  );
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const showUserError = touched && !isEmailValid;
  const showLegacyError = !isEmailValid; // legacy :invalid fires immediately even before interaction!

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPointer({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(480px circle at ${pointer.x}% ${pointer.y}%, rgba(16,185,129,0.09), transparent 65%)`,
        }}
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
              <Sparkles className="h-3 w-3" />
              RenderJet Interactive Form Stage
            </span>
            <span className="apple-mono text-[11px] text-[var(--ink-muted)]">
              {config.fieldSizingContent ? "field-sizing: content" : "fixed-height"} ·{" "}
              {config.userPseudoValidation ? ":user-invalid" : ":invalid"}
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            {config.name}
          </h1>
        </div>
      </div>

      {/* Interactive Playground */}
      <div className="mint-dots relative mt-5 space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-6">
        {/* 1. Auto-Grow Textarea */}
        <div
          className={`rounded-2xl border bg-[var(--surface)] p-4 shadow-sm transition-colors ${
            config.parentHasHighlight && promptText.trim().length < 12
              ? "border-rose-400"
              : "border-[var(--border)]"
          }`}
        >
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-semibold">
              1. Native Auto-Grow Textarea (<code>field-sizing: content</code>)
            </label>
            <span className="apple-mono rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
              {promptText.length} chars · 0 JS listeners
            </span>
          </div>
          <textarea
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            style={{
              fieldSizing: config.fieldSizingContent ? "content" : "fixed",
              minHeight: `${config.minHeightRem}rem`,
              maxHeight: `${config.maxHeightRem}rem`,
              caretColor: config.caretColor,
              accentColor: config.accentColor,
            } as React.CSSProperties}
            className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/50 px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-500"
          />
        </div>

        {/* 2. Side-by-Side :user-invalid vs legacy :invalid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div
            className={`rounded-2xl border bg-[var(--surface)] p-4 transition ${
              showUserError
                ? "border-rose-500 ring-2 ring-rose-500/15"
                : isEmailValid
                  ? "border-emerald-500"
                  : "border-[var(--border)]"
            }`}
          >
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Modern :user-invalid</span>
              {isEmailValid ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              ) : showUserError ? (
                <AlertCircle className="h-4 w-4 text-rose-500" />
              ) : (
                <span className="apple-mono text-[10px] text-[var(--ink-muted)]">
                  calm on load
                </span>
              )}
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => {
                setTouched(true);
                soundEngine.play(isEmailValid ? "valid" : "error");
              }}
              placeholder="you@domain.com"
              className="mt-2.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/50 px-3 py-2 text-xs outline-none"
            />
            <p className="mt-1.5 text-[11px] text-[var(--ink-muted)]">
              {showUserError
                ? "Triggered only after blur — zero premature red flash."
                : "Waits patiently until you finish typing."}
            </p>
          </div>

          <div
            className={`rounded-2xl border bg-[var(--surface)] p-4 transition ${
              showLegacyError ? "border-rose-500 ring-2 ring-rose-500/15" : "border-emerald-500"
            }`}
          >
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Legacy :invalid</span>
              {showLegacyError ? (
                <AlertCircle className="h-4 w-4 text-rose-500" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              )}
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="mt-2.5 w-full rounded-xl border border-rose-400 bg-rose-500/5 px-3 py-2 text-xs outline-none"
            />
            <p className="mt-1.5 text-[11px] text-rose-600 dark:text-rose-400">
              {showLegacyError
                ? "Yells red immediately on page load before any input!"
                : "Valid email entered."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
