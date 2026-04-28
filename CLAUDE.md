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

React 19 app built with Vite. No routing, no external state library, no persistence (data resets on page refresh). All state is managed with `useState`.

**Component tree:**
```
App                        — owns transactions state, passes onAdd / transactions as props
├── Summary                — receives transactions, computes and displays income/expenses/balance
├── TransactionForm        — owns its own form state, calls onAdd(transaction) on submit
└── TransactionList        — owns filter state, receives transactions and renders filtered table
```

**Transaction shape:**
```js
{ id, description, amount, type, category, date }
// type: "income" | "expense"
// category: "food" | "housing" | "utilities" | "transport" | "entertainment" | "salary" | "other"
// amount: number
```

**Known issue (intentional — this is a course starter project):**
- "Freelance Work" in seed data is typed as `"expense"` but categorized as `"salary"`.
- A `.delete-btn` CSS class exists in `App.css` but delete functionality is not implemented.

Styling is plain CSS in `src/App.css` with no CSS framework.
