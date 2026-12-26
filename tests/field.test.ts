import test from "node:test";
import assert from "node:assert/strict";
import {
  evaluateValidationFriction,
  generateFieldCode,
} from "../lib/fieldEngine.ts";
import { BUILTIN_FIELDS } from "../lib/presets.ts";

test("evaluateValidationFriction computes noise reduction and JS lines saved", () => {
  const active = evaluateValidationFriction(BUILTIN_FIELDS[0]);
  assert.equal(active.frictionReductionPct, 82);
  assert.equal(active.jsLinesSaved, 80);

  const disabled = evaluateValidationFriction({
    ...BUILTIN_FIELDS[0],
    userPseudoValidation: false,
  });
  assert.equal(disabled.frictionReductionPct, 15);
});

test("generateFieldCode emits field-sizing: content, :user-invalid, and :has()", () => {
  const bundle = generateFieldCode(BUILTIN_FIELDS[0]);
  assert.match(bundle.css, /field-sizing:\s*content/);
  assert.match(bundle.css, /:user-invalid/);
  assert.match(bundle.css, /:has\(:user-invalid\)/);
  assert.match(bundle.tailwind, /\[field-sizing:content\]/);
  assert.match(bundle.tailwind, /has-\[:user-invalid\]/);
});
