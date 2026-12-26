"use client";

import React from "react";
import type { FrictionPoint } from "@/lib/fieldEngine";

interface ValidationFrictionChartProps {
  points: FrictionPoint[];
  reductionPct: number;
}

export function ValidationFrictionChart({
  points,
  reductionPct,
}: ValidationFrictionChartProps) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold tracking-tight">
            Validation Friction Telemetry
          </h3>
          <p className="text-xs text-[var(--ink-muted)]">
            Premature error noise: Legacy :invalid vs :user-invalid
          </p>
        </div>
        <span className="apple-mono rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
          -{reductionPct}% noise
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {points.map((p) => (
          <div key={p.stage} className="space-y-1">
            <div className="flex justify-between text-[11px] font-medium">
              <span>{p.stage}</span>
              <span className="apple-mono text-[var(--ink-muted)]">
                Legacy {p.legacyInvalid}% · :user-invalid {p.userInvalid}%
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-2.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                <div
                  className="h-full rounded-full bg-rose-400"
                  style={{ width: `${p.legacyInvalid}%` }}
                />
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{ width: `${p.userInvalid}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
