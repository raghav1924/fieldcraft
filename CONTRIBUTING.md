# Contributing to FieldCraft

Thank you for contributing to **FieldCraft**!

## Development Workflow

1. Branch from `main` using a descriptive branch name.
2. Keep all frontend code in **TypeScript** (`.ts` / `.tsx`).
3. Run the verification suite before opening a PR:
   ```bash
   npm run typecheck
   npm test
   npm run build
   backend/.venv/bin/python -m unittest backend/test_api.py
   ```

## Form Ergonomics Checklist

- Verify `field-sizing: content` and `:user-invalid` rules emit in CSS and Tailwind v4.
