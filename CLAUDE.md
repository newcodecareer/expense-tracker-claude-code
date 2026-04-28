# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # install dependencies (required before first run)
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build
npm run preview   # preview production build
npm run lint      # run ESLint
```

No test suite is configured.

## Architecture

This is a single-component React 19 app built with Vite. All application logic lives in `src/App.jsx` — there are no sub-components or routing. State is managed entirely with `useState`; there is no external state library or persistence (data resets on page refresh).

**Transaction shape:**
```js
{ id, description, amount, type, category, date }
// type: "income" | "expense"
// category: "food" | "housing" | "utilities" | "transport" | "entertainment" | "salary" | "other"
// amount: stored as a string (number input value), not a number
```

**Known bugs (intentional — this is a course starter project):**
- `amount` is stored as a string, so `reduce((sum, t) => sum + t.amount, 0)` does string concatenation instead of addition, breaking the summary totals.
- "Freelance Work" in seed data is typed as `"expense"` but categorized as `"salary"`.
- A `.delete-btn` CSS class exists in `App.css` but delete functionality is not implemented in `App.jsx`.

Styling is plain CSS in `src/App.css` with no CSS framework.
