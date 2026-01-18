# AGENTS.md

This document provides guidelines for AI agents working in this codebase.

## Project Overview

Moto-Prep is a Next.js 16 internationalized web application using:
- **Framework**: Next.js 16.1.3 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Internationalization**: next-intl 4.7
- **Linting**: ESLint 9

## Build, Lint, and Test Commands

### Core Commands
```bash
npm run dev        # Start development server on http://localhost:3000
npm run build      # Production build
npm run start      # Start production server
npm run lint       # Run ESLint across entire project
```

### Linting
```bash
npm run lint              # Lint all files
npx eslint <file>         # Lint specific file
npx eslint --fix <file>   # Lint and auto-fix a file
```

### Type Checking
```bash
npx tsc --noEmit          # Run TypeScript compiler without emitting files
```

## Code Style Guidelines

### TypeScript
- **Strict Mode**: Enabled in `tsconfig.json` - no implicit `any` types
- **Use Type Inference**: Let TypeScript infer types when obvious; annotate when unclear
- **Avoid `any`**: Use `unknown` or explicit types instead
- **Use Readonly**: Mark arrays and objects as `readonly` when not mutated
- **Return Types**: Always specify return types for exported functions

### Imports and Exports
- Use ES modules with named exports where appropriate
- Group imports in this order:
  1. Next.js / React imports
  2. Third-party library imports (alphabetical)
  3. next-intl imports
  4. Local imports (relative paths, `@/*` aliases)
- Use `@/*` alias for imports from root (e.g., `import { routing } from '@/routing'`)

```typescript
import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';
```

### Naming Conventions
- **Components**: PascalCase for React components (e.g., `Header.tsx`)
- **Files**: kebab-case for non-component files (e.g., `routing.ts`, `navigation.ts`)
- **Variables/Functions**: camelCase
- **Constants**: SCREAMING_SNAKE_CASE for global constants
- **Types/Interfaces**: PascalCase with `Type` suffix for types (e.g., `LocaleType`)

### React/Next.js Patterns
- **Server Components**: Default to server components; use `'use client'` only when needed
- **Async Components**: Mark async page components as `async function`
- **Readonly Props**: Use `Readonly<{...}>` for component props
- **Error Handling**: Use Next.js `notFound()` for 404 errors
- **Links**: Use `next-intl/navigation` `Link` component for localized links

### File Organization
- `app/` - Next.js App Router pages and layouts
- `lib/` - Utility functions and configuration
- `messages/` - i18n JSON files (one per locale)
- `public/` - Static assets

### Error Handling
- Use try/catch with `notFound()` for locale validation
- Let Next.js handle errors via error boundaries
- Avoid console.log in production code

### Tailwind CSS
- Use `@import "tailwindcss";` for v4
- Define custom colors in CSS variables under `@theme inline`
- Follow the existing color palette: `--primary`, `--secondary`, `--cta`, etc.
- Use utility classes for styling; avoid custom CSS when possible
- Implement glassmorphism effects via `.glass` and `.glass-card` classes

### Internationalization
- All user-facing strings go in `messages/*.json` files
- Use `next-intl/server` for server-side translations
- Use `next-intl/navigation` for localized routing
- Validate locales in `i18n.ts` using `routing.locales`

### ESLint Configuration
- Extends `eslint-config-next` for Next.js best practices
- Ignores: `.next/`, `out/`, `build/`, `next-env.d.ts`
- Run `npm run lint` before committing

## Common Patterns

### Locale Validation
```typescript
import { notFound } from 'next/navigation';
import { routing } from './routing';

if (!locale || !routing.locales.includes(locale as any)) {
  notFound();
}
```

### Creating Navigation
```typescript
import createNavigation from 'next-intl/navigation';
import { routing } from './routing';

const { Link, redirect, usePathname, useRouter } = createNavigation(routing);
export { Link, redirect, usePathname, useRouter };
```

## Testing

No test framework is currently configured. To add tests:
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```
