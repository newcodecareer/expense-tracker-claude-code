---
name: deploy
description: Deploy the app to staging — runs lint, builds the production bundle, and pushes to the remote.
---

Deploy the app to staging by running these steps in order. Stop and report the error if any step fails — do not proceed to the next step.

## Step 1 — Run tests

This project has no test suite configured (`npm test` is not defined). Run the linter instead as the quality gate:

```
npm run lint
```

If lint reports errors, fix them before continuing and re-run lint to confirm they are resolved.

## Step 2 — Build the production bundle

```
npm run build
```

Confirm the build succeeds and report the output size summary from Vite.

## Step 3 — Push to staging

Commit any uncommitted changes with an appropriate message, then push the current branch to the remote:

```
git push origin main
```

If there is no remote configured, inform the user and ask them to add one before deploying.

## Done

Report which steps completed successfully and confirm the app has been pushed to staging.
