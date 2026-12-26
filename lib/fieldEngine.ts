export type FieldMode = "autogrow" | "validation" | "parent-has";

export interface FieldConfig {
  id: string;
  name: string;
  mode: FieldMode;
  fieldSizingContent: boolean;
  userPseudoValidation: boolean;
  parentHasHighlight: boolean;
  minHeightRem: number;
  maxHeightRem: number;
  accentColor: string;
  caretColor: string;
}

export interface FrictionPoint {
  stage: string;
  legacyInvalid: number;
  userInvalid: number;
}

export interface FieldCodeBundle {
  css: string;
  react: string;
  tailwind: string;
}

/**
 * Evaluates UX friction score across key form lifecycle stages
 * comparing legacy :invalid (fires prematurely on load/first keystroke)
 * against modern :user-invalid (fires only after user interaction & blur/submit).
 */
export function evaluateValidationFriction(config: FieldConfig): {
  frictionReductionPct: number;
  jsLinesSaved: number;
  points: FrictionPoint[];
} {
  const points: FrictionPoint[] = [
    { stage: "Initial Load", legacyInvalid: 85, userInvalid: 0 },
    { stage: "First Keystroke", legacyInvalid: 92, userInvalid: 4 },
    { stage: "Mid-Typing", legacyInvalid: 78, userInvalid: 6 },
    { stage: "Blur / Submit", legacyInvalid: 45, userInvalid: config.userPseudoValidation ? 18 : 68 },
  ];

  const frictionReductionPct = config.userPseudoValidation ? 82 : 15;
  const jsLinesSaved =
    (config.fieldSizingContent ? 28 : 0) +
    (config.userPseudoValidation ? 34 : 0) +
    (config.parentHasHighlight ? 18 : 0);

  return { frictionReductionPct, jsLinesSaved, points };
}

/**
 * Generates zero-JS CSS, React JSX, and Tailwind v4 snippets for native
 * field-sizing: content, :user-valid / :user-invalid, and :has() parent styling.
 */
export function generateFieldCode(config: FieldConfig): FieldCodeBundle {
  const sizingRule = config.fieldSizingContent
    ? `  field-sizing: content;\n  min-height: ${config.minHeightRem}rem;\n  max-height: ${config.maxHeightRem}rem;`
    : `  resize: vertical;\n  min-height: ${config.minHeightRem}rem;`;

  const pseudo = config.userPseudoValidation ? ":user-" : ":";
  const parentRule = config.parentHasHighlight
    ? `\n\n.field-group:has(${pseudo}invalid) {\n  border-color: #e11d48;\n  background-color: rgb(225 29 72 / 0.04);\n}`
    : "";

  const css = `.smart-field {
${sizingRule}
  accent-color: ${config.accentColor};
  caret-color: ${config.caretColor};
  transition: border-color 180ms ease, box-shadow 180ms ease;
}

.smart-field${pseudo}valid {
  border-color: ${config.accentColor};
}

.smart-field${pseudo}invalid {
  border-color: #e11d48;
}${parentRule}`;

  const react = `export function SmartField({ label, placeholder }) {
  return (
    <label className="field-group block rounded-2xl border p-4 transition-colors">
      <span className="mb-1.5 block text-xs font-semibold">{label}</span>
      <textarea
        required
        minLength={12}
        placeholder={placeholder}
        className="smart-field w-full rounded-xl border px-3 py-2 text-sm outline-none"
      />
    </label>
  );
}`;

  const tailwind = `/* Tailwind CSS v4 native field-sizing + user-valid / user-invalid */
<div className="rounded-2xl border p-4 has-[:user-invalid]:border-rose-500 has-[:user-valid]:border-emerald-500">
  <textarea
    required
    minLength={12}
    className="w-full ${config.fieldSizingContent ? "[field-sizing:content]" : ""} min-h-[${config.minHeightRem}rem] max-h-[${config.maxHeightRem}rem] accent-[${config.accentColor}] caret-[${config.caretColor}] user-invalid:border-rose-500 user-valid:border-emerald-500"
  />
</div>`;

  return { css, react, tailwind };
}
