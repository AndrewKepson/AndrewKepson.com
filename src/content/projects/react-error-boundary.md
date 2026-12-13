---
title: "@andrewkepson/react-error-boundary"
order: 3
year: "2026"
status: "Open Source"
category: "Open Source Projects"
summary: "A lightweight, production-safe React error boundary package with fallback UI, reset handling, error callbacks, context tagging, and async error support via useErrorBoundary."
stack:
  - "Open Source Projects"
  - "React"
  - "TypeScript"
  - "npm"
npmUrl: "https://www.npmjs.com/package/@andrewkepson/react-error-boundary"
repoUrl: "https://github.com/AndrewKepson/react-error-boundary"
featured: true
placeholder: false
---

## Overview

`@andrewkepson/react-error-boundary` is an MIT-licensed React error boundary package built for real production applications (React 16.14+, including Next.js App Router and React Server Components via a bundled `"use client"` directive).

```bash
npm install @andrewkepson/react-error-boundary
```

## Key Features

- **Safe-by-default fallback UI:** Renders a minimal `role="alert"` fallback with `errorContext` tagging and intentionally hides `error.message` by default so sensitive internal details (API keys, stack internals, file paths) never leak into production DOM.
- **Flexible recovery patterns:** Supports static fallback nodes or a `fallback(error, reset)` render function with a stable reset callback.
- **Async error delegation with `useErrorBoundary`:** Catch errors inside async handlers or data-loading flows and hand them off to the nearest `ErrorBoundary` via `showBoundary(err)` and `resetBoundary()`.
- **Safe message extraction:** Ships a `getErrorMessage(error)` helper to safely normalize both `Error` instances and non-Error thrown values when opting into user-facing messages.

## Quick Example

```tsx
import { ErrorBoundary } from "@andrewkepson/react-error-boundary"

export function CheckoutShell() {
  return (
    <ErrorBoundary errorContext="CheckoutProviders">
      <CheckoutFlow />
    </ErrorBoundary>
  )
}
```
