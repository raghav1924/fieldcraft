"use client";

import React from "react";

/**
 * Custom geometric SVG brand mark for FieldCraft.
 * Depicts an auto-expanding input field with an active cursor caret.
 */
export function FieldCraftLogo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="FieldCraft Logo"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="fcGrad" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#fcGrad)" />
      <rect
        x="8"
        y="11"
        width="24"
        height="18"
        rx="5"
        fill="#FFFFFF"
        fillOpacity="0.18"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      {/* Caret bar */}
      <line x1="14" y1="15.5" x2="14" y2="24.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      {/* Auto-expand text lines */}
      <line x1="18.5" y1="17.5" x2="27" y2="17.5" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="18.5" y1="22.5" x2="24" y2="22.5" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
