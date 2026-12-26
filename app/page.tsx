"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Sun, Moon, Volume2, VolumeX, Plus, Trash2 } from "lucide-react";
import {
  evaluateValidationFriction,
  generateFieldCode,
  type FieldConfig,
  type FieldMode,
} from "@/lib/fieldEngine";
import { BUILTIN_FIELDS } from "@/lib/presets";
import { soundEngine } from "@/lib/renderjoy/sound-engine";
import { FieldCraftLogo } from "@/components/FieldCraftLogo";
import { SpatialFormStage } from "@/components/renderjet/SpatialFormStage";
import { ValidationFrictionChart } from "@/components/ValidationFrictionChart";
import { FieldCodeExport } from "@/components/FieldCodeExport";

const API_BASE = "http://127.0.0.1:8110";

const MODE_TABS: { id: FieldMode; label: string }[] = [
  { id: "autogrow", label: "Auto-Grow" },
  { id: "validation", label: ":user-invalid" },
  { id: "parent-has", label: "Parent :has()" },
];

export default function FieldCraftPage() {
  const [dark, setDark] = useState(false);
  const [audioOn, setAudioOn] = useState(true);
  const [presets, setPresets] = useState<FieldConfig[]>(BUILTIN_FIELDS);
  const [config, setConfig] = useState<FieldConfig>(BUILTIN_FIELDS[0]);
  const [apiStatus, setApiStatus] = useState<"online" | "local">("local");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    soundEngine.enabled = audioOn;
  }, [audioOn]);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/forms`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setPresets(data);
          setApiStatus("online");
        }
      })
      .catch(() => {
        if (active) setApiStatus("local");
      });
    return () => {
      active = false;
    };
  }, []);

  const friction = useMemo(() => evaluateValidationFriction(config), [config]);
  const codeBundle = useMemo(() => generateFieldCode(config), [config]);

  const saveFormPreset = async () => {
    soundEngine.play("copy");
    const custom: FieldConfig = {
      ...config,
      id: `custom-${Date.now()}`,
      name: `${config.name} Copy`,
    };
    setPresets((prev) => [custom, ...prev]);
    try {
      const res = await fetch(`${API_BASE}/api/forms`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(custom),
      });
      if (res.ok) setApiStatus("online");
    } catch {
      // local fallback
    }
  };

  const deleteFormPreset = async (id: string) => {
    soundEngine.play("toggle");
    setPresets((prev) => prev.filter((p) => p.id !== id));
    try {
      await fetch(`${API_BASE}/api/forms/${id}`, { method: "DELETE" });
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Editorial Mint Navbar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <FieldCraftLogo size={36} />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-tight">
                  FieldCraft
                </span>
                <span className="apple-mono rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                  TS · Form UX
                </span>
              </div>
              <p className="text-[11px] text-[var(--ink-muted)]">
                field-sizing: content · :user-invalid · :has()
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] p-1">
            {MODE_TABS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  soundEngine.play("click");
                  const match = presets.find((p) => p.mode === m.id);
                  if (match) setConfig(match);
                  else setConfig((c) => ({ ...c, mode: m.id }));
                }}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                  config.mode === m.id
                    ? "bg-[#0F172A] text-white dark:bg-emerald-500 dark:text-slate-950"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-[11px] font-medium">
              <span
                className={`h-2 w-2 rounded-full ${
                  apiStatus === "online" ? "bg-emerald-500" : "bg-amber-400"
                }`}
              />
              FastAPI {apiStatus}
            </span>

            <button
              type="button"
              onClick={() => setAudioOn((v) => !v)}
              aria-label="Toggle audio"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] transition hover:bg-[var(--surface-muted)]"
            >
              {audioOn ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.play("toggle");
                setDark((v) => !v);
              }}
              aria-label="Toggle theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] transition hover:bg-[var(--surface-muted)]"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Cols: Interactive Form Stage + Code Export */}
          <div className="space-y-6 lg:col-span-7">
            <SpatialFormStage config={config} />
            <FieldCodeExport bundle={codeBundle} />
          </div>

          {/* Right 5 Cols: Ergonomics Controls, Friction Telemetry & Presets */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold tracking-tight">
                    Form Ergonomics
                  </h2>
                  <p className="text-xs text-[var(--ink-muted)]">
                    ~{friction.jsLinesSaved} lines of JS boilerplate eliminated
                  </p>
                </div>
                <button
                  type="button"
                  onClick={saveFormPreset}
                  className="inline-flex items-center gap-1 rounded-full bg-[#0F172A] px-3.5 py-1.5 text-xs font-medium text-white transition hover:opacity-90 dark:bg-emerald-500 dark:text-slate-950"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Save
                </button>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/50 px-3.5 py-2.5">
                  <span className="apple-mono font-medium">field-sizing: content</span>
                  <input
                    type="checkbox"
                    checked={config.fieldSizingContent}
                    onChange={(e) => {
                      soundEngine.play("toggle");
                      setConfig((c) => ({
                        ...c,
                        fieldSizingContent: e.target.checked,
                      }));
                    }}
                    className="h-4 w-4 accent-[#10B981]"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/50 px-3.5 py-2.5">
                  <span className="apple-mono font-medium">:user-valid / :user-invalid</span>
                  <input
                    type="checkbox"
                    checked={config.userPseudoValidation}
                    onChange={(e) => {
                      soundEngine.play("toggle");
                      setConfig((c) => ({
                        ...c,
                        userPseudoValidation: e.target.checked,
                      }));
                    }}
                    className="h-4 w-4 accent-[#10B981]"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/50 px-3.5 py-2.5">
                  <span className="apple-mono font-medium">:has(:user-invalid) parent</span>
                  <input
                    type="checkbox"
                    checked={config.parentHasHighlight}
                    onChange={(e) => {
                      soundEngine.play("toggle");
                      setConfig((c) => ({
                        ...c,
                        parentHasHighlight: e.target.checked,
                      }));
                    }}
                    className="h-4 w-4 accent-[#10B981]"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <div className="flex justify-between font-medium">
                      <span>Min Height</span>
                      <span className="apple-mono">{config.minHeightRem}rem</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={8}
                      step={0.5}
                      value={config.minHeightRem}
                      onChange={(e) =>
                        setConfig((c) => ({
                          ...c,
                          minHeightRem: Number(e.target.value),
                        }))
                      }
                      className="mt-1.5 w-full accent-[#10B981]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between font-medium">
                      <span>Max Height</span>
                      <span className="apple-mono">{config.maxHeightRem}rem</span>
                    </div>
                    <input
                      type="range"
                      min={6}
                      max={20}
                      step={1}
                      value={config.maxHeightRem}
                      onChange={(e) =>
                        setConfig((c) => ({
                          ...c,
                          maxHeightRem: Number(e.target.value),
                        }))
                      }
                      className="mt-1.5 w-full accent-[#6366F1]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <ValidationFrictionChart
              points={friction.points}
              reductionPct={friction.frictionReductionPct}
            />

            {/* Saved Presets */}
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
              <h3 className="text-sm font-semibold tracking-tight">
                Form Presets
              </h3>
              <div className="mt-3 space-y-2">
                {presets.map((p) => (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-xs transition ${
                      config.id === p.id
                        ? "border-emerald-500 bg-emerald-500/10 font-semibold"
                        : "border-[var(--border)] hover:bg-[var(--surface-muted)]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.play("click");
                        setConfig(p);
                      }}
                      className="flex-1 text-left"
                    >
                      <span>{p.name}</span>
                      <span className="apple-mono ml-2 text-[10px] text-[var(--ink-muted)]">
                        {p.mode}
                      </span>
                    </button>
                    {p.id.startsWith("custom-") && (
                      <button
                        type="button"
                        onClick={() => deleteFormPreset(p.id)}
                        aria-label={`Delete ${p.name}`}
                        className="ml-2 text-[var(--ink-muted)] hover:text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Multi-Column Footer with Oversized Animated Brand Wordmark */}
      <footer className="mt-10 border-t border-[var(--border)] bg-[var(--surface)] pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-8 pb-8 sm:grid-cols-4">
            <div className="col-span-2 sm:col-span-1">
              <div className="flex items-center gap-2.5 font-semibold">
                <FieldCraftLogo size={28} />
                FieldCraft
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                TypeScript studio for native CSS{" "}
                <code className="apple-mono">field-sizing: content</code>,{" "}
                <code className="apple-mono">:user-invalid</code>, and{" "}
                <code className="apple-mono">:has()</code> form UX.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Primitives
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>field-sizing: content</li>
                <li>:user-valid / :user-invalid</li>
                <li>:has(:user-invalid)</li>
                <li>accent-color &amp; caret-color</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Packages
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>RenderJet Stage</li>
                <li>RenderJoy Audio</li>
                <li>FastAPI Form API</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Stack
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>Next.js 15 + TypeScript</li>
                <li>SF Pro Typography</li>
                <li>MIT Open Source</li>
              </ul>
            </div>
          </div>

          <div className="overflow-hidden border-t border-[var(--border)] pt-6 text-center">
            <div className="field-wordmark select-none text-[clamp(3rem,13vw,10rem)] font-black leading-[0.88] tracking-tighter">
              FIELDCRAFT
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
