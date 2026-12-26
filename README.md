# FieldCraft — CSS `field-sizing`, `:user-valid` & `:has()` Form Studio

![FieldCraft Studio Overview](docs/screenshots/01-studio-overview.png)

**FieldCraft** is a **TypeScript** (`Next.js 15`, `React 19`, `Tailwind CSS`) studio for designing, stress-testing, and exporting zero-JS native form UX with **CSS `field-sizing: content`**, **`:user-valid` / `:user-invalid`**, and **`:has(:user-invalid)`** parent selectors, paired with a lightweight **FastAPI** form preset backend.

Built as **Build #38** (TypeScript edition) with an Editorial Mint & Obsidian UI (`#F5F7F6` canvas, Apple SF Pro typography, bespoke `FieldCraftLogo`, Light/Dark toggle, and an animated `FIELDCRAFT` footer wordmark), reusable **RenderJet** form stage, and **RenderJoy** Web Audio haptics.

---

## Full Workbench & Footer

![FieldCraft Full Workbench](docs/screenshots/02-full-workbench.png)

---

## Why FieldCraft?

Modern CSS eliminates JS `scrollHeight` auto-grow listeners and premature `:invalid` validation flashes:
- **`field-sizing: content`** — `<textarea>` and `<input>` fields expand natively to match user input.
- **`:user-valid` & `:user-invalid`** — wait patiently until the user interacts and blurs/submits instead of yelling red on page load.
- **`:has(:user-invalid)`** — style entire parent form cards cleanly with zero React state boilerplate.

---

## Architecture & Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript 5.7, Tailwind CSS |
| **Spatial & Audio** | `components/renderjet/SpatialFormStage.tsx` (RenderJet), `lib/renderjoy/sound-engine.ts` (RenderJoy) |
| **Core Engine** | `lib/fieldEngine.ts` (`evaluateValidationFriction`, `generateFieldCode`) |
| **Backend API** | Python FastAPI (`backend/main.py`, port `8110`) |
| **Testing** | Node.js built-in test runner (`tests/field.test.ts`) + Python `unittest` (`backend/test_api.py`) |

---

## Getting Started

```bash
npm install
npm run dev
```

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --port 8110 --reload
```

### Run Typecheck, Tests & Build
```bash
npm run typecheck
npm test
npm run build
backend/.venv/bin/python -m unittest backend/test_api.py
```

---

## License

MIT © 2026 Jatin Sharma
